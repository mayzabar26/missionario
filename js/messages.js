
/*
 * messages.js
 * Responsável pelas mensagens e pelos avisos.
 */

// Dados demonstrativos das mensagens.
export const mensagens = [
    {
        id: 1,
        titulo: "Aviso importante do grupo",
        resumo: "Confira as orientações e os próximos compromissos.",
        conteudo:
            "Esta é uma mensagem de demonstração do Missionário. " +
            "Aqui, o responsável poderá publicar orientações, " +
            "informações de encontros e outros avisos importantes.",
        remetente: "Responsável pelo grupo",
        data: "Mensagem de demonstração",
        lida: false
    },
    {
        id: 2,
        titulo: "Lembrete acadêmico",
        resumo: "Consulte as datas e os prazos do seu bloco.",
        conteudo:
            "Este é um lembrete demonstrativo. Antes de cadastrar " +
            "uma data acadêmica real, confirme a informação em uma " +
            "fonte oficial do BYU-Pathway.",
        remetente: "Aviso acadêmico",
        data: "Mensagem de demonstração",
        lida: false
    }
];

/*
 * Recebe elementos e funções do script.js.
 * Isso permite reutilizar o código sem duplicar funções auxiliares.
 */
export function criarMensagens({
    pageContent,
    menuMessageCount,
    escaparHTML,
    mostrarMensagem
}) {
    function atualizarContadorMensagens() {
        const naoLidas = mensagens.filter(
            mensagem => !mensagem.lida
        ).length;

        menuMessageCount.textContent = naoLidas;
        menuMessageCount.classList.toggle(
            "hidden",
            naoLidas === 0
        );

        const notificationDot = document.querySelector(
            ".notification-dot"
        );

        if (notificationDot) {
            notificationDot.classList.toggle(
                "hidden",
                naoLidas === 0
            );
        }
    }

    function renderizarMensagens() {
        const naoLidas = mensagens.filter(
            mensagem => !mensagem.lida
        ).length;

        return `
            <section class="page-heading">
                <div>
                    <p class="eyebrow">COMUNICADOS E AVISOS</p>
                    <h1>Suas mensagens</h1>
                    <p>
                        Um espaço para consultar as mensagens e os comunicados
                        dos responsáveis.
                    </p>
                </div>

                <button
                    class="button-secondary"
                    type="button"
                    data-action="mark-all-read">
                    Marcar todas como lidas
                </button>
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <h2>Sua caixa de mensagens</h2>
                        <p>${naoLidas} mensagem(ns) não lida(s).</p>
                    </div>

                    <div class="card-icon" aria-hidden="true">✉</div>
                </div>

                <div class="message-list">
                    ${mensagens.length
                        ? mensagens.map(mensagem => `
                            <article class="message-item">
                                <span
                                    class="message-marker ${mensagem.lida ? "read" : ""}"
                                    aria-hidden="true">
                                </span>

                                <div class="message-content">
                                    <h3>${escaparHTML(mensagem.titulo)}</h3>
                                    <p>${escaparHTML(mensagem.resumo)}</p>

                                    <span class="message-meta">
                                        ${escaparHTML(mensagem.remetente)}
                                        · ${escaparHTML(mensagem.data)}
                                    </span>

                                    <button
                                        class="message-open"
                                        type="button"
                                        data-message-id="${mensagem.id}">
                                        Abrir mensagem →
                                    </button>
                                </div>
                            </article>
                        `).join("")
                        : `
                            <div class="empty-state">
                                <strong>Nenhuma mensagem por enquanto</strong>
                                <p>
                                    Quando houver um novo comunicado,
                                    ele aparecerá aqui.
                                </p>
                            </div>
                        `
                    }
                </div>
            </section>
        `;
    }

    function abrirMensagem(id) {
        const mensagem = mensagens.find(
            item => item.id === Number(id)
        );

        if (!mensagem) {
            mostrarMensagem(
                "Não foi possível encontrar essa mensagem."
            );
            return;
        }

        // A mensagem passa a ser considerada lida.
        mensagem.lida = true;
        atualizarContadorMensagens();

        pageContent.innerHTML = `
            <section class="page-heading">
                <div>
                    <p class="eyebrow">SUAS MENSAGENS</p>
                    <h1>${escaparHTML(mensagem.titulo)}</h1>
                    <p>${escaparHTML(mensagem.remetente)}</p>
                </div>

                <button
                    class="button-secondary"
                    type="button"
                    data-go="mensagens">
                    ← Voltar às mensagens
                </button>
            </section>

            <article class="card">
                <p class="message-meta">
                    ${escaparHTML(mensagem.data)}
                </p>

                <div style="margin-top: 20px;">
                    <p class="detail-text">
                        ${escaparHTML(mensagem.conteudo)}
                    </p>
                </div>

                <div style="margin-top: 24px;">
                    <button
                        class="button-primary"
                        type="button"
                        data-go="mensagens">
                        Voltar à caixa de mensagens
                    </button>
                </div>
            </article>
        `;

        pageContent.focus();
    }

    function marcarTodasComoLidas() {
        mensagens.forEach(mensagem => {
            mensagem.lida = true;
        });

        atualizarContadorMensagens();
    }

    // Disponibiliza as funções que o script.js precisa usar.
    return {
        renderizarMensagens,
        abrirMensagem,
        atualizarContadorMensagens,
        marcarTodasComoLidas
    };
}