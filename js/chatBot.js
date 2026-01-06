document.addEventListener("DOMContentLoaded", () => {
    // --- 1. REFERÊNCIAS DO DOM ---
    const trigger = document.getElementById("botTrigger");
    const windowChat = document.getElementById("chatWindow");
    const closeBtn = document.getElementById("chatClose");
    const chatBody = document.getElementById("chatBody");
    
    // Variáveis de Estado
    let inputArea, nameInput, sendBtn;
    let userName = "";
    let isChatOpen = false;

    // ============================================================
    // 2. CÉREBRO DO BOT (BASE DE CONHECIMENTO & FILOSOFIA UNIT)
    // ============================================================
    const knowledge = {
        // --- ABERTURA ---
        intro: {
            msg: "Saudações. Sou a I.A. da UNIT Academy. 🤖<br><br>Minha função é alinhar seu perfil à arquitetura de aprendizado ideal.<br>Para iniciarmos o protocolo, <strong>como prefere ser chamado?</strong>",
            type: "input"
        },

        // --- MENU PRINCIPAL ---
        menu: {
            getMsg: (name) => `Conectado, <strong>${name}</strong>. A UNIT não forma digitadores de código, formamos <strong>Arquitetos de Soluções</strong>.<br><br>Qual é o seu objetivo estratégico hoje?`,
            options: [
                { text: "🚀 Iniciar Carreira (Do Zero ao Pro)", next: "perfil_iniciante" },
                { text: "💰 Automatizar & Escalar (Business)", next: "perfil_empreendedor" },
                { text: "💎 Entender o Acesso Vitalício (Combo)", next: "info_combo" },
                { text: "🎨 IA Criativa & Design", next: "perfil_criativo" },
                { text: "📱 Criar Apps (Mobile Wrapper)", next: "perfil_mobile" },
                { text: "🧠 Filosofia & Manifesto UNIT", next: "manifesto_unit" },
                { text: "❓ Dúvidas Frequentes (FAQ)", next: "faq_rapido" }
            ]
        },

        // --- FLUXO 1: INICIANTE ---
        perfil_iniciante: {
            msg: "Entendido. O mercado está saturado de amadores, mas faminto por quem domina a IA como ferramenta de execução.<br><br>Para começar, você precisa de base sólida em <strong>Web Full Stack</strong>, mas com a mentalidade <em>IA-First</em> (o robô codifica, você arquiteta).",
            options: [
                { text: "📄 Ver Ementa Técnica (Web Stack)", action: "open_modal", target: "web" },
                { text: "💎 Quero o Combo Completo (Recomendado)", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                { text: "Quero apenas o curso Web", action: "checkout_flow", url: "LINK_KIWIFY_WEB" },
                { text: "Voltar ao Menu", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 2: EMPREENDEDOR / AUTOMAÇÃO ---
        perfil_empreendedor: {
            msg: "Perfeito. Você busca <strong>Soberania Técnica</strong>. A ideia não é ser programador por hobby, mas criar ativos que trabalham 24h.<br><br>No módulo de <strong>Automação & Bots</strong>, ensinamos a criar 'funcionários digitais', scrapers e robôs de trading.",
            options: [
                { text: "📄 Ver Ementa (Automação)", action: "open_modal", target: "automacao" },
                { text: "💎 Garantir Acesso Vitalício (Combo)", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                { text: "Quero apenas Automação", action: "checkout_flow", url: "LINK_KIWIFY_AUTOMACAO" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 3: IA CRIATIVA ---
        perfil_criativo: {
            msg: "Visual é poder. Na UNIT, ensinamos a gerar assets de nível estúdio (Vídeo, Imagem, Voz) sem depender de designers.<br><br>Domine ferramentas como Midjourney, Runway e ElevenLabs para criar produtos digitais completos.",
            options: [
                { text: "📄 Ver Ementa (IA Criativa)", action: "open_modal", target: "criativa" },
                { text: "💎 Quero o Combo (Design + Dev)", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 4: MOBILE ---
        perfil_mobile: {
            msg: "A tela mais importante do mundo. Usamos a técnica <strong>Wrapper</strong> para transformar sistemas Web em Apps Nativos (Android/iOS) em tempo recorde, sem a complexidade do Java/Swift tradicional.",
            options: [
                { text: "📄 Ver Ementa (Mobile)", action: "open_modal", target: "mobile" },
                { text: "💎 Quero o Combo Arquiteto", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 5: COMBO VITALÍCIO ---
        info_combo: {
            msg: "O <strong>UNIT Pass (Vitalício)</strong> é a escolha de quem joga o jogo do longo prazo.<br><br><strong>O que está incluso:</strong><br>✅ <strong>4 Formações:</strong> IA Criativa + Automação + Web Full Stack + Mobile.<br>✅ <strong>Updates Eternos:</strong> Novas IAs surgem todo mês, nós atualizamos o curso e você não paga nada a mais.<br>✅ <strong>Certificação Master:</strong> Reconhecimento completo de competência.<br>✅ <strong>Economia:</strong> Mais barato que comprar 2 cursos avulsos.",
            options: [
                { text: "Quero o Acesso Vitalício Agora", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                { text: "Prefiro escolher um módulo avulso", next: "menu_treinamentos" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 6: MANIFESTO & FILOSOFIA ---
        manifesto_unit: {
            msg: "A UNIT nasce da visão de <strong>Gustavo Kali</strong>. Acreditamos no conceito de <em>Isoteísmo do Criador</em>: ao dominar o código e a IA, você deixa de ser criatura das circunstâncias para ser o criador da sua realidade.<br><br>Nosso foco é pragmático: <strong>Autonomia Técnica Real</strong>. Você não deve depender de agências, sócios técnicos ou ferramentas limitadas.",
            options: [
                { text: "Me identifiquei. Quero começar.", next: "menu_treinamentos" },
                { text: "Quem é Gustavo Kali?", next: "bio_gustavo" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        bio_gustavo: {
            msg: "Gustavo é Arquiteto de Ecossistemas Digitais. Diferente de professores teóricos, ele atua no campo de batalha com <strong>Trading Quantitativo</strong>, <strong>SaaS de Alta Escala</strong> e <strong>Automação Empresarial</strong>.<br><br>Seu lema: 'Software não é custo, é motor de expansão'.",
            options: [
                { text: "Ver grade de treinamentos", next: "menu_treinamentos" },
                { text: "Voltar", next: "back_to_menu" }
            ]
        },

        // --- FLUXO 7: FAQ RÁPIDO ---
        faq_rapido: {
            msg: "Selecione sua dúvida para uma resposta imediata:",
            options: [
                { text: "💻 Preciso saber programar antes?", next: "faq_programar" },
                { text: "🛡️ Tem garantia?", next: "faq_garantia" },
                { text: "📅 O acesso expira?", next: "faq_acesso" },
                { text: "📱 Preciso de PC Gamer?", next: "faq_pc" },
                { text: "Voltar ao Menu", next: "back_to_menu" }
            ]
        },
        faq_programar: {
            msg: "<strong>Não.</strong> A metodologia IA-First foi feita para isso. A IA escreve o código pesado. Nós te ensinamos a arquitetar, ler e corrigir. É o fim da barreira de entrada técnica.",
            options: [{ text: "Entendi, voltar às dúvidas", next: "faq_rapido" }, { text: "Ir para Cursos", next: "menu_treinamentos" }]
        },
        faq_garantia: {
            msg: "<strong>Risco Zero.</strong> Garantia incondicional de 7 dias pela Kiwify. Se não gostar, reembolso total com um clique.",
            options: [{ text: "Entendi, voltar às dúvidas", next: "faq_rapido" }, { text: "Ir para Cursos", next: "menu_treinamentos" }]
        },
        faq_acesso: {
            msg: "<strong>Não expira.</strong> O acesso é Vitalício. Você estuda no seu ritmo e recebe atualizações futuras sem custo extra.",
            options: [{ text: "Entendi, voltar às dúvidas", next: "faq_rapido" }, { text: "Ir para Cursos", next: "menu_treinamentos" }]
        },
        faq_pc: {
            msg: "<strong>Não.</strong> A IA (OpenAI/Google) processa tudo na nuvem. Um notebook simples ou PC básico com acesso à internet é suficiente.",
            options: [{ text: "Entendi, voltar às dúvidas", next: "faq_rapido" }, { text: "Ir para Cursos", next: "menu_treinamentos" }]
        },

        // --- AUXILIARES ---
        menu_treinamentos: {
            msg: "Aqui está o arsenal completo da UNIT:",
            options: [
                { text: "💎 Combo Vitalício (Melhor Decisão)", next: "info_combo" },
                { text: "🎨 IA Criativa", action: "open_modal", target: "criativa" },
                { text: "🤖 Automação & Bots", action: "open_modal", target: "automacao" },
                { text: "💻 Web Full Stack", action: "open_modal", target: "web" },
                { text: "📱 Apps Mobile", action: "open_modal", target: "mobile" },
                { text: "🔙 Voltar", next: "back_to_menu" }
            ]
        }
    };

    // ============================================================
    // 3. MOTOR DE EXECUÇÃO (LÓGICA)
    // ============================================================

    function initInputArea() {
        // Verifica se já existe para não duplicar
        if (!document.getElementById("botInputArea")) {
            const div = document.createElement("div");
            div.id = "botInputArea";
            div.className = "chat-input-area";
            div.innerHTML = `
                <input type="text" id="botNameInput" class="chat-input" placeholder="Digite seu nome..." autocomplete="off">
                <button id="botSendBtn" class="chat-send"><i class="fa-solid fa-paper-plane"></i></button>
            `;
            windowChat.appendChild(div);
            
            inputArea = div;
            nameInput = document.getElementById("botNameInput");
            sendBtn = document.getElementById("botSendBtn");

            sendBtn.onclick = handleNameSubmit;
            nameInput.onkeypress = (e) => { if(e.key === "Enter") handleNameSubmit(); };
        } else {
            // Se já existe, apenas reconecta as variáveis
            inputArea = document.getElementById("botInputArea");
            nameInput = document.getElementById("botNameInput");
        }
    }

    function showTyping() {
        const div = document.createElement("div");
        div.className = "msg msg-bot typing-indicator";
        div.id = "typingBubble";
        div.innerHTML = `<span>.</span><span>.</span><span>.</span>`;
        chatBody.appendChild(div);
        chatBody.scrollTop = chatBody.scrollHeight;
        return div;
    }

    function addMsg(text, type, delay = 0) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const div = document.createElement("div");
                div.className = `msg msg-${type}`;
                div.innerHTML = text;
                chatBody.appendChild(div);
                chatBody.scrollTop = chatBody.scrollHeight;
                resolve();
            }, delay);
        });
    }

    function addOptions(options) {
        const div = document.createElement("div");
        div.className = "chat-options";
        options.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "chat-btn";
            btn.innerHTML = `<span style="color:var(--neon-green)">›</span> ${opt.text}`;
            btn.onclick = () => handleOptionClick(opt);
            div.appendChild(btn);
        });
        chatBody.appendChild(div);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function handleNameSubmit() {
        const name = nameInput.value.trim();
        if (name.length > 1) {
            userName = name;
            addMsg(name, "user"); 
            inputArea.classList.remove("active");
            
            const typing = showTyping();
            setTimeout(() => {
                typing.remove();
                const menuData = knowledge.menu;
                addMsg(menuData.getMsg(userName), "bot");
                addOptions(menuData.options);
            }, 1000);
        }
    }

    function handleOptionClick(opt) {
        addMsg(opt.text, "user"); 
        
        const oldOpts = document.querySelectorAll(".chat-options");
        oldOpts.forEach(el => el.remove());

        const typing = showTyping();

        setTimeout(() => {
            typing.remove();

            if (opt.action === "open_modal") {
                addMsg("Carregando ementa técnica... 📄", "bot");
                if (typeof abrirModalM === "function") {
                    abrirModalM(opt.target);
                    setTimeout(() => {
                        addMsg(`Ementa de ${opt.target.toUpperCase()} aberta. Próximo passo?`, "bot");
                        addOptions([
                            { text: "✅ Quero o COMBO Vitalício (Recomendado)", action: "checkout_flow", url: "LINK_KIWIFY_COMBO_COMPLETO" },
                            { text: "Apenas este curso", action: "checkout_flow", url: `LINK_KIWIFY_${opt.target.toUpperCase()}` },
                            { text: "🔙 Menu Principal", next: "back_to_menu" }
                        ]);
                    }, 1200);
                }
            } 
            else if (opt.action === "checkout_flow") {
                addMsg("Iniciando protocolo de segurança... 🔒", "bot");
                setTimeout(() => {
                    addMsg("Redirecionando para Kiwify...", "bot");
                    setTimeout(() => {
                        if(opt.url.includes("LINK_KIWIFY")) {
                            alert(`[SIMULAÇÃO] Ir para: ${opt.url}\n(Configure os links no JS)`);
                        } else {
                            window.location.href = opt.url;
                        }
                    }, 1000);
                }, 800);
            }
            else if (opt.next) {
                runFlow(opt.next);
            }

        }, 600);
    }

    function runFlow(flowKey) {
        if (flowKey === "back_to_menu") {
            const menuData = knowledge.menu;
            addMsg(`Menu Principal. Como posso ajudar, ${userName}?`, "bot");
            addOptions(menuData.options);
            return;
        }

        const data = knowledge[flowKey];
        if (data) {
            const msgText = (typeof data.getMsg === "function") ? data.getMsg(userName) : data.msg;
            addMsg(msgText, "bot");
            if (data.options) addOptions(data.options);
        }
    }

    // ============================================================
    // 4. CONTROLE DE JANELA & CORREÇÃO DO BUG "1ª VEZ"
    // ============================================================

    function openChat() {
        windowChat.classList.add("open");
        isChatOpen = true;
        
        if (window.innerWidth < 768) {
            document.body.classList.add("chat-open");
        }

        // --- CORREÇÃO DO BUG DA TELA BRANCA ---
        // Verifica se NÃO tem usuário definido (primeira vez) 
        // OU se o chat está visualmente vazio (mesmo com comentários HTML)
        if (!userName) {
            
            // 1. Limpeza Forçada: Remove comentários HTML e lixo
            chatBody.innerHTML = ""; 

            // 2. Inicializa o Input
            initInputArea();

            // 3. Inicia o fluxo
            setTimeout(() => {
                addMsg(knowledge.intro.msg, "bot");
                
                // 4. Mostra o input e foca
                setTimeout(() => {
                    const input = document.getElementById("botInputArea");
                    if(input) {
                        input.classList.add("active");
                        const field = document.getElementById("botNameInput");
                        if(field) field.focus(); // Traz o teclado no mobile
                    }
                }, 500);
            }, 300);
        }
    }

    function resetAndCloseChat() {
        windowChat.classList.remove("open");
        isChatOpen = false;
        document.body.classList.remove("chat-open");

        // Reseta tudo para garantir experiência nova ao reabrir
        setTimeout(() => {
            userName = ""; 
            chatBody.innerHTML = ""; 
            if(inputArea) inputArea.classList.remove("active");
            if(nameInput) nameInput.value = "";
        }, 400); 
    }

    trigger.addEventListener("click", () => {
        if (!isChatOpen) openChat();
        else resetAndCloseChat();
    });

    closeBtn.addEventListener("click", resetAndCloseChat);
});