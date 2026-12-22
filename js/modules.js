/*
 * modules.js
 * Responsável por renderizar as páginas dos módulos.
 */

export function criarModulos({
    paginasModulos,
    escaparHTML,
    renderizarPainel
}) {
    function renderizarModulo(pagina) {
        const modulo = paginasModulos[pagina];

        if (!modulo) {
            return renderizarPainel();
        }

        return `
            <section class="page-heading">
                <div>
                    <p class="eyebrow">MISSIONÁRIO</p>
                    <h1>${escaparHTML(modulo.titulo)}</h1>
                    <p>${escaparHTML(modulo.descricao)}</p>
                </div>
            </section>

            <div class="module-grid">
                ${modulo.cartoes.map(cartao => `
                    <article class="card module-card">
                        <div class="card-icon" aria-hidden="true">
                            ${escaparHTML(modulo.icone)}
                        </div>

                        <h2>${escaparHTML(cartao.titulo)}</h2>
                        <p>${escaparHTML(cartao.texto)}</p>

                        <div>
                            ${cartao.destino
                                ? `
                                    <button
                                        class="button-primary"
                                        type="button"
                                        data-go="${cartao.destino}">
                                        ${escaparHTML(cartao.botao)} →
                                    </button>
                                `
                                : `
                                    <button
                                        class="button-secondary"
                                        type="button"
                                        data-demo="Esta funcionalidade será desenvolvida na próxima etapa.">
                                        ${escaparHTML(cartao.botao)}
                                    </button>
                                `
                            }
                        </div>
                    </article>
                `).join("")}
            </div>

            <div class="notice-panel" style="margin-top: 22px;">
                Esta é a estrutura inicial desta página.
                As funcionalidades e os dados reais serão adicionados
                nas próximas etapas.
            </div>
        `;
    }

    return {
        renderizarModulo
    };
}