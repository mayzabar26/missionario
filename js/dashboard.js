/*
 * dashboard.js
 * Responsável por renderizar o Painel principal.
 */

export function criarPainel({
    calcularProgresso,
    eventos,
    mensagens,
    hoje,
    escaparHTML,
    formatarHoras,
    videoSemanal
}) {

    /*================= 6. PAINEL PRINCIPAL =================*/
    function renderizarPainel() {
        const progresso = calcularProgresso();
    
        const proximosEventos = [...eventos]
            .sort((a, b) => a.data - b.data)
            .slice(0, 3);
    
        const mensagensRecentes = mensagens.slice(0, 3);
    
        const dataHoje = new Intl.DateTimeFormat("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(hoje);
    
        return `
            <section class="page-heading">
                <div>
                    <p class="eyebrow">${escaparHTML(dataHoje)}</p>
                    <h1>Bem-vindo ao Missionário!</h1>
                    <p>
                        Acompanhe seu progresso e fique por dentro
                        das novidades da semana.
                    </p>
                </div>
            </section>
    
            <div class="dashboard-grid">
    
                <div class="dashboard-column">
    
                    <!-- PROGRESSO SEMANAL -->
                    <section class="card">
                        <div class="card-header">
                            <div>
                                <h2>Seu progresso semanal</h2>
                                <p>Acompanhe suas horas desta semana.</p>
                            </div>
    
                            <div class="card-icon" aria-hidden="true">◷</div>
                        </div>
    
                        <div class="progress-summary">
                            <div class="progress-number">
                                ${escaparHTML(formatarHoras(progresso.realizadas))}
                                <small>/ ${escaparHTML(formatarHoras(progresso.meta))}</small>
                            </div>
    
                            <span class="progress-percent">
                                ${progresso.percentual.toFixed(1)}%
                            </span>
                        </div>
    
                        <div
                            class="progress-track"
                            role="progressbar"
                            aria-label="Progresso semanal"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow="${progresso.percentual}">
                            <div
                                class="progress-fill"
                                style="width: ${progresso.percentual}%">
                            </div>
                        </div>
    
                        <div class="progress-details">
                            <span>Meta semanal: <strong>${escaparHTML(formatarHoras(progresso.meta))}</strong></span>
                            <span>Restante: <strong>${escaparHTML(formatarHoras(progresso.restantes))}</strong></span>
                        </div>
    
                        <div class="progress-note">
                            ✨ Cada passo conta! Continue avançando em direção à sua meta.
                        </div>
    
                        <div style="margin-top: 18px;">
                            <button
                                class="button-secondary"
                                type="button"
                                data-go="tracking">
                                Ver meu tracking →
                            </button>
                        </div>
                    </section>
    
                    <!-- VÍDEO DA SEMANA -->
                    <section class="card">
                        <div class="card-header">
                            <div>
                                <h2>Vídeo da semana</h2>
                                <p>Seu conteúdo de treinamento.</p>
                            </div>
    
                            <div class="card-icon" aria-hidden="true">▷</div>
                        </div>
    
                        <div class="video-thumbnail">
                            <span class="video-decoration" aria-hidden="true">M</span>
    
                            <button
                                class="play-button"
                                type="button"
                                id="playVideoButton"
                                aria-label="Abrir vídeo da semana">
                                ▶
                            </button>
                        </div>
    
                        <span class="video-tag">Treinamento semanal</span>
    
                        <h3 class="video-title">
                            ${escaparHTML(videoSemanal.titulo)}
                        </h3>
    
                        <p class="video-description">
                            ${escaparHTML(videoSemanal.descricao)}
                        </p>
    
                        <div style="margin-top: 18px;">
                            <button
                                class="button-primary"
                                type="button"
                                data-go="treinamentos">
                                Ver treinamentos →
                            </button>
                        </div>
                    </section>
    
                </div>
    
                <div class="dashboard-column">
    
                    <!-- CALENDÁRIO RESUMIDO -->
                    <section class="card">
                        <div class="card-header">
                            <div>
                                <h2>Próximos eventos</h2>
                                <p>Veja o que está por vir.</p>
                            </div>
    
                            <div class="card-icon" aria-hidden="true">▦</div>
                        </div>
    
                        <div class="event-list">
                            ${proximosEventos.length
                                ? proximosEventos.map(evento => `
                                    <article class="event-item">
                                        <div class="event-date">
                                            <strong>${evento.data.getDate()}</strong>
                                            <span>${escaparHTML(
                                                new Intl.DateTimeFormat("pt-BR", {
                                                    month: "short"
                                                }).format(evento.data).replace(".", "")
                                            )}</span>
                                        </div>
    
                                        <div class="event-info">
                                            <h3>${escaparHTML(evento.titulo)}</h3>
                                            <p>${escaparHTML(evento.horario)}</p>
                                        </div>
    
                                        <span class="event-type">
                                            ${escaparHTML(evento.tipo)}
                                        </span>
                                    </article>
                                `).join("")
                                : `
                                    <div class="empty-state">
                                        <strong>Nenhum evento cadastrado</strong>
                                        <p>Os próximos eventos aparecerão aqui.</p>
                                    </div>
                                `
                            }
                        </div>
    
                        <div style="margin-top: 20px;">
                            <button
                                class="button-secondary"
                                type="button"
                                data-go="calendario">
                                Abrir calendário →
                            </button>
                        </div>
                    </section>
    
                    <!-- SUAS MENSAGENS -->
                    <section class="card">
                        <div class="card-header">
                            <div>
                                <h2>Suas mensagens</h2>
                                <p>Comunicados e avisos importantes.</p>
                            </div>
    
                            <div class="card-icon" aria-hidden="true">✉</div>
                        </div>
    
                        <div class="message-list">
                            ${mensagensRecentes.length
                                ? mensagensRecentes.map(mensagem => `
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
                                            </span>
    
                                            <button
                                                class="message-open"
                                                type="button"
                                                data-message-id="${mensagem.id}">
                                                Ler mensagem →
                                            </button>
                                        </div>
                                    </article>
                                `).join("")
                                : `
                                    <div class="empty-state">
                                        <strong>Tudo em dia!</strong>
                                        <p>Você não tem mensagens no momento.</p>
                                    </div>
                                `
                            }
                        </div>
    
                        <div style="margin-top: 20px;">
                            <button
                                class="button-secondary"
                                type="button"
                                data-go="mensagens">
                                Ver todas as mensagens →
                            </button>
                        </div>
                    </section>
    
                </div>
            </div>
        `;
    }

    return {
        renderizarPainel
    };
}