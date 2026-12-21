/*================= 1. ELEMENTOS DO HTML =================*/
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const pageContent = document.getElementById("pageContent");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");

const profileButton = document.getElementById("profileButton");
const profileDropdown = document.getElementById("profileDropdown");

const notificationButton = document.getElementById("notificationButton");
const toast = document.getElementById("toast");

const menuMessageCount = document.getElementById("menuMessageCount");

const profileOption = document.getElementById("profileOption");
const preferencesOption = document.getElementById("preferencesOption");
const logoutOption = document.getElementById("logoutOption");

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =========================================
   2. DADOS DE DEMONSTRAÇÃO

   Depois, esses dados poderão vir do banco
   de dados do Missionário.
========================================= */

const progressoSemanal = {
    horasRealizadas: 5.5,
    metaSemanal: 8
};

const videoSemanal = {
    titulo: "Treinamento da semana",
    descricao: "Conteúdo de capacitação para seu desenvolvimento missionário.",
    url: ""
};

/*
    Os eventos abaixo são apenas exemplos.
    Não representam datas oficiais do BYU-Pathway.
*/

const hoje = new Date();

function criarDataFutura(dias) {
    const data = new Date();

    data.setDate(data.getDate() + dias);

    return data;
}

const eventos = [
    {
        titulo: "Encontro do grupo",
        data: criarDataFutura(2),
        horario: "Horário a confirmar",
        tipo: "Encontro",
        descricao: "Encontro demonstrativo do grupo missionário."
    },
    {
        titulo: "Prazo acadêmico",
        data: criarDataFutura(5),
        horario: "Consulte a fonte oficial",
        tipo: "Acadêmico",
        descricao: "Evento ilustrativo. Confirme a data no calendário oficial."
    },
    {
        titulo: "Acompanhamento semanal",
        data: criarDataFutura(7),
        horario: "Horário a confirmar",
        tipo: "Grupo",
        descricao: "Momento demonstrativo de acompanhamento semanal."
    }
];

const mensagens = [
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


/*================= 3. FUNÇÕES AUXILIARES =================*/
let toastTimeout;

function mostrarMensagem(texto) {
    toast.textContent = texto;
    toast.classList.remove("hidden");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3500);
}

function escaparHTML(texto) {
    const caracteres = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    };

    return String(texto).replace(/[&<>"']/g, caractere => {
        return caracteres[caractere];
    });
}

function formatarData(data) {
    return new Intl.DateTimeFormat("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(data);
}

function formatarDataCurta(data) {
    return new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short"
    }).format(data).replace(".", "");
}

function formatarHoras(horas) {
    const horasInteiras = Math.floor(horas);
    const minutos = Math.round((horas - horasInteiras) * 60);

    if (minutos === 60) {
        return `${horasInteiras + 1}h`;
    }

    if (minutos === 0) {
        return `${horasInteiras}h`;
    }

    return `${horasInteiras}h ${minutos}min`;
}

function calcularProgresso() {
    const realizadas = progressoSemanal.horasRealizadas;
    const meta = progressoSemanal.metaSemanal;

    const percentual = meta > 0
        ? Math.min((realizadas / meta) * 100, 100)
        : 0;

    const restantes = Math.max(meta - realizadas, 0);

    return {
        realizadas,
        meta,
        percentual,
        restantes
    };
}


/*================= 4. MENU LATERAL =================*/
function abrirMenu() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.remove("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
}

function fecharMenu() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});

sidebarOverlay.addEventListener("click", fecharMenu);


/* =========================================
   5. CABEÇALHO E NAVEGAÇÃO

   Cada opção abre uma tela diferente.
   O parâmetro ?pagina= identifica a tela.
========================================= */
const nomesPaginas = {
    painel: "Painel principal",
    encontros: "Meus encontros",
    treinamentos: "Treinamentos",
    tracking: "Tracking missionário",
    acompanhamento: "Acompanhamento semanal",
    grupo: "Meu grupo",
    calendario: "Calendário acadêmico",
    ferramentas: "Ferramentas e links",
    mensagens: "Suas mensagens"
};

function obterPaginaAtual() {
    const parametros = new URLSearchParams(window.location.search);
    const pagina = parametros.get("pagina");

    return Object.hasOwn(nomesPaginas, pagina) ? pagina : "painel";
}

function atualizarMenu(paginaAtual) {
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        const estaAtivo = link.dataset.page === paginaAtual;

        link.classList.toggle("active", estaAtivo);

        if (estaAtivo) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function navegarPara(pagina, registrarHistorico = true) {
    if (!Object.hasOwn(nomesPaginas, pagina)) {
        pagina = "painel";
    }

    if (registrarHistorico) {
        const novaURL = new URL(window.location.href);
        novaURL.searchParams.set("pagina", pagina);

        window.history.pushState(
            { pagina },
            "",
            novaURL.pathname + novaURL.search + novaURL.hash
        );
    }

    atualizarMenu(pagina);
    breadcrumbCurrent.textContent = nomesPaginas[pagina];

    document.title = `${nomesPaginas[pagina]} | Missionário`;

    fecharMenu();
    profileDropdown.classList.add("hidden");
    profileButton.setAttribute("aria-expanded", "false");

    renderizarPagina(pagina);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const pagina = link.dataset.page;

        if (pagina) {
            navegarPara(pagina);
        }
    });
});

/* Permite voltar e avançar no navegador. */
window.addEventListener("popstate", () => {
    navegarPara(obterPaginaAtual(), false);
});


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


/*================= 7. PÁGINAS DOS MÓDULOS =================*/
const paginasModulos = {
    encontros: {
        titulo: "Meus encontros",
        descricao: "Consulte seus encontros e acompanhe seus compromissos.",
        icone: "▣",
        cartoes: [
            {
                titulo: "Próximos encontros",
                texto: "Os encontros agendados serão exibidos nesta área.",
                botao: "Ver calendário",
                destino: "calendario"
            },
            {
                titulo: "Histórico de encontros",
                texto: "Consulte os registros dos encontros anteriores.",
                botao: "Consultar registros",
                destino: null
            }
        ]
    },

    treinamentos: {
        titulo: "Treinamentos",
        descricao: "Acesse os vídeos e materiais de capacitação.",
        icone: "▷",
        cartoes: [
            {
                titulo: "Treinamento da semana",
                texto: "O conteúdo semanal será disponibilizado aqui.",
                botao: "Ver painel",
                destino: "painel"
            },
            {
                titulo: "Biblioteca de treinamentos",
                texto: "Aqui ficarão os vídeos e materiais organizados por tema.",
                botao: "Ver biblioteca",
                destino: null
            }
        ]
    },

    tracking: {
        titulo: "Tracking missionário",
        descricao: "Acompanhe o registro das suas atividades e horas.",
        icone: "◷",
        cartoes: [
            {
                titulo: "Progresso desta semana",
                texto: `Você registrou ${formatarHoras(progressoSemanal.horasRealizadas)} de ${formatarHoras(progressoSemanal.metaSemanal)} na demonstração.`,
                botao: "Ver painel",
                destino: "painel"
            },
            {
                titulo: "Histórico de progresso",
                texto: "Os registros de semanas anteriores serão exibidos aqui.",
                botao: "Consultar histórico",
                destino: null
            }
        ]
    },

    acompanhamento: {
        titulo: "Acompanhamento semanal",
        descricao: "Consulte os acompanhamentos e relatórios semanais.",
        icone: "☷",
        cartoes: [
            {
                titulo: "Meu acompanhamento",
                texto: "As informações de acompanhamento serão organizadas aqui.",
                botao: "Ver grupo",
                destino: "grupo"
            },
            {
                titulo: "Relatórios semanais",
                texto: "Aqui ficarão os relatórios enviados e seus históricos.",
                botao: "Ver relatórios",
                destino: null
            }
        ]
    },

    grupo: {
        titulo: "Meu grupo",
        descricao: "Consulte informações e comunicados do seu grupo.",
        icone: "♧",
        cartoes: [
            {
                titulo: "Integrantes",
                texto: "A lista de integrantes será exibida aqui.",
                botao: "Ver integrantes",
                destino: null
            },
            {
                titulo: "Comunicados do grupo",
                texto: "Acesse as mensagens enviadas pelos responsáveis.",
                botao: "Ver mensagens",
                destino: "mensagens"
            }
        ]
    },

    ferramentas: {
        titulo: "Ferramentas e links",
        descricao: "Encontre recursos úteis para sua rotina missionária.",
        icone: "⚙",
        cartoes: [
            {
                titulo: "Recursos acadêmicos",
                texto: "Links úteis para consultar informações acadêmicas.",
                botao: "Abrir calendário",
                destino: "calendario"
            },
            {
                titulo: "Materiais de treinamento",
                texto: "Consulte os materiais disponibilizados no aplicativo.",
                botao: "Ver treinamentos",
                destino: "treinamentos"
            }
        ]
    }
};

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


/* =========================================
   8. CALENDÁRIO ACADÊMICO

   As datas de exemplo não são oficiais.
========================================= */

let mesExibido = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    1
);

let dataSelecionada = null;

function mesmaData(a, b) {
    return a.getFullYear() === b.getFullYear()
        && a.getMonth() === b.getMonth()
        && a.getDate() === b.getDate();
}

function obterEventosDoDia(data) {
    return eventos.filter(evento => mesmaData(evento.data, data));
}

function renderizarCalendario() {
    const ano = mesExibido.getFullYear();
    const mes = mesExibido.getMonth();

    const primeiroDia = new Date(ano, mes, 1);
    const ultimoDia = new Date(ano, mes + 1, 0);

    /* Ajusta a semana para começar na segunda-feira. */
    const deslocamento = (primeiroDia.getDay() + 6) % 7;

    const diasMesAnterior = deslocamento;
    const totalDias = ultimoDia.getDate();

    const nomeMes = new Intl.DateTimeFormat("pt-BR", {
        month: "long",
        year: "numeric"
    }).format(mesExibido);

    let diasHTML = "";

    for (let i = 0; i < diasMesAnterior; i++) {
        diasHTML += `
            <button class="calendar-day" disabled aria-hidden="true"></button>
        `;
    }

    for (let dia = 1; dia <= totalDias; dia++) {
        const data = new Date(ano, mes, dia);

        const temEvento = obterEventosDoDia(data).length > 0;
        const ehHoje = mesmaData(data, hoje);
        const selecionado = dataSelecionada
            && mesmaData(data, dataSelecionada);

        const classes = [
            "calendar-day",
            temEvento ? "has-event" : "",
            ehHoje ? "today" : "",
            selecionado ? "selected" : ""
        ].filter(Boolean).join(" ");

        diasHTML += `
            <button
                type="button"
                class="${classes}"
                data-calendar-day="${dia}"
                aria-label="${dia} de ${nomeMes}"
                ${ehHoje ? 'aria-current="date"' : ""}>
                <span>${dia}</span>
                ${temEvento ? '<span class="day-dot"></span>' : ""}
            </button>
        `;
    }

    const totalCelulas = diasMesAnterior + totalDias;
    const celulasRestantes = (7 - (totalCelulas % 7)) % 7;

    for (let i = 0; i < celulasRestantes; i++) {
        diasHTML += `
            <button class="calendar-day" disabled aria-hidden="true"></button>
        `;
    }

    const eventosMes = eventos.filter(evento =>
        evento.data.getFullYear() === ano
        && evento.data.getMonth() === mes
    );

    let detalheHTML = "";

    if (dataSelecionada) {
        const eventosDia = obterEventosDoDia(dataSelecionada);

        detalheHTML = `
            <div class="calendar-event-details">
                <h3>${escaparHTML(formatarData(dataSelecionada))}</h3>

                ${eventosDia.length
                    ? eventosDia.map(evento => `
                        <article class="event-item" style="margin-bottom: 14px;">
                            <div class="event-date">
                                <strong>${evento.data.getDate()}</strong>
                                <span>${escaparHTML(evento.tipo)}</span>
                            </div>

                            <div class="event-info">
                                <h3>${escaparHTML(evento.titulo)}</h3>
                                <p>${escaparHTML(evento.descricao)}</p>
                                <p>${escaparHTML(evento.horario)}</p>
                            </div>
                        </article>
                    `).join("")
                    : `
                        <p>Nenhum evento demonstrativo cadastrado para este dia.</p>
                    `
                }
            </div>
        `;
    } else {
        detalheHTML = `
            <div class="calendar-event-details">
                <h3>Eventos deste mês</h3>

                ${eventosMes.length
                    ? eventosMes.map(evento => `
                        <article class="event-item" style="margin-bottom: 14px;">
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
                        </article>
                    `).join("")
                    : `
                        <p>Não há eventos demonstrativos cadastrados neste mês.</p>
                    `
                }
            </div>
        `;
    }

    return `
        <section class="page-heading">
            <div>
                <p class="eyebrow">DATAS IMPORTANTES</p>
                <h1>Calendário acadêmico</h1>
                <p>
                    Consulte os eventos e organize seus compromissos.
                    Confirme os prazos acadêmicos nas fontes oficiais.
                </p>
            </div>
        </section>

        <section class="card">
            <div class="notice-panel" style="margin-bottom: 20px;">
                Os eventos exibidos atualmente são exemplos de demonstração,
                não datas oficiais do BYU-Pathway.
            </div>

            <div class="calendar-toolbar">
                <h2>${escaparHTML(
                    nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1)
                )}</h2>

                <div class="calendar-controls">
                    <button type="button" id="previousMonth"
                        aria-label="Mês anterior">←</button>
                    <button type="button" id="currentMonth"
                        aria-label="Voltar para o mês atual">Hoje</button>
                    <button type="button" id="nextMonth"
                        aria-label="Próximo mês">→</button>
                </div>
            </div>

            <div class="calendar-grid">
                ${["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
                    .map(dia => `
                        <div class="calendar-weekday">${dia}</div>
                    `).join("")}

                ${diasHTML}
            </div>

            ${detalheHTML}
        </section>
    `;
}


/* =========================================
   9. PÁGINA SUAS MENSAGENS
========================================= */

function renderizarMensagens() {
    const naoLidas = mensagens.filter(mensagem => !mensagem.lida).length;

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
                            <span class="message-marker ${mensagem.lida ? "read" : ""}"
                                aria-hidden="true"></span>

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
                            <p>Quando houver um novo comunicado, ele aparecerá aqui.</p>
                        </div>
                    `
                }
            </div>
        </section>
    `;
}


/*================= 10. ABRIR UMA MENSAGEM COMPLETA =================*/
function abrirMensagem(id) {
    const mensagem = mensagens.find(item => item.id === Number(id));

    if (!mensagem) {
        mostrarMensagem("Não foi possível encontrar essa mensagem.");
        return;
    }

    mensagem.lida = true;
    atualizarContadorMensagens();

    pageContent.innerHTML = `
        <section class="page-heading">
            <div>
                <p class="eyebrow">SUAS MENSAGENS</p>
                <h1>${escaparHTML(mensagem.titulo)}</h1>
                <p>${escaparHTML(mensagem.remetente)}</p>
            </div>

            <button class="button-secondary" type="button" data-go="mensagens">
                ← Voltar às mensagens
            </button>
        </section>

        <article class="card">
            <p class="message-meta">${escaparHTML(mensagem.data)}</p>

            <div style="margin-top: 20px;">
                <p class="detail-text">${escaparHTML(mensagem.conteudo)}</p>
            </div>

            <div style="margin-top: 24px;">
                <button class="button-primary" type="button" data-go="mensagens">
                    Voltar à caixa de mensagens
                </button>
            </div>
        </article>
    `;

    pageContent.focus();
}

function atualizarContadorMensagens() {
    const naoLidas = mensagens.filter(mensagem => !mensagem.lida).length;

    menuMessageCount.textContent = naoLidas;
    menuMessageCount.classList.toggle("hidden", naoLidas === 0);

    const notificationDot = document.querySelector(".notification-dot");

    if (notificationDot) {
        notificationDot.classList.toggle("hidden", naoLidas === 0);
    }
}


/*================= 11. EXIBIR A PÁGINA ESCOLHIDA =================*/
function renderizarPagina(pagina) {
    if (pagina === "painel") {
        pageContent.innerHTML = renderizarPainel();
    } else if (pagina === "mensagens") {
        pageContent.innerHTML = renderizarMensagens();
    } else if (pagina === "calendario") {
        pageContent.innerHTML = renderizarCalendario();
    } else {
        pageContent.innerHTML = renderizarModulo(pagina);
    }

    atualizarContadorMensagens();
}


/* =========================================
   12. CLIQUES NO CONTEÚDO

   Os botões funcionam mesmo depois que
   o JavaScript troca o conteúdo da página.
========================================= */

pageContent.addEventListener("click", event => {
    const botao = event.target.closest("button");

    if (!botao) {
        return;
    }

    /* Navegação entre módulos. */
    if (botao.dataset.go) {
        navegarPara(botao.dataset.go);
        return;
    }

    /* Abrir mensagem completa. */
    if (botao.dataset.messageId) {
        abrirMensagem(botao.dataset.messageId);
        return;
    }

    /* Ações demonstrativas dos módulos. */
    if (botao.dataset.demo) {
        mostrarMensagem(botao.dataset.demo);
        return;
    }

    /* Selecionar dia no calendário. */
    if (botao.dataset.calendarDay) {
        const dia = Number(botao.dataset.calendarDay);

        dataSelecionada = new Date(
            mesExibido.getFullYear(),
            mesExibido.getMonth(),
            dia
        );

        pageContent.innerHTML = renderizarCalendario();
        return;
    }

    /* Navegar entre meses. */
    if (botao.id === "previousMonth") {
        mesExibido = new Date(
            mesExibido.getFullYear(),
            mesExibido.getMonth() - 1,
            1
        );

        dataSelecionada = null;
        pageContent.innerHTML = renderizarCalendario();
        return;
    }

    if (botao.id === "nextMonth") {
        mesExibido = new Date(
            mesExibido.getFullYear(),
            mesExibido.getMonth() + 1,
            1
        );

        dataSelecionada = null;
        pageContent.innerHTML = renderizarCalendario();
        return;
    }

    if (botao.id === "currentMonth") {
        mesExibido = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
        dataSelecionada = null;
        pageContent.innerHTML = renderizarCalendario();
        return;
    }

    /* Vídeo: abre o endereço quando for cadastrado. */
    if (botao.id === "playVideoButton") {
        if (videoSemanal.url) {
            window.open(videoSemanal.url, "_blank", "noopener,noreferrer");
        } else {
            mostrarMensagem(
                "O link do vídeo ainda não foi cadastrado."
            );
        }

        return;
    }

    /* Marcar todas as mensagens como lidas. */
    if (botao.dataset.action === "mark-all-read") {
        mensagens.forEach(mensagem => {
            mensagem.lida = true;
        });

        renderizarPagina("mensagens");
        mostrarMensagem("Todas as mensagens foram marcadas como lidas.");
    }
});


/*================= 13. NOTIFICAÇÕES =================*/
notificationButton.addEventListener("click", () => {
    navegarPara("mensagens");
});


/*================= 14. MENU DO PERFIL ================= */
profileButton.addEventListener("click", () => {
    const vaiAbrir = profileDropdown.classList.contains("hidden");

    profileDropdown.classList.toggle("hidden", !vaiAbrir);
    profileButton.setAttribute("aria-expanded", String(vaiAbrir));
});

document.addEventListener("click", event => {
    const clicouNoPerfil = profileButton.contains(event.target);
    const clicouNoDropdown = profileDropdown.contains(event.target);

    if (!clicouNoPerfil && !clicouNoDropdown) {
        profileDropdown.classList.add("hidden");
        profileButton.setAttribute("aria-expanded", "false");
    }
});

profileOption.addEventListener("click", () => {
    mostrarMensagem("A página de perfil será desenvolvida posteriormente.");
    profileDropdown.classList.add("hidden");
    profileButton.setAttribute("aria-expanded", "false");
});

preferencesOption.addEventListener("click", () => {
    mostrarMensagem("As preferências serão configuradas em uma próxima etapa.");
    profileDropdown.classList.add("hidden");
    profileButton.setAttribute("aria-expanded", "false");
});

logoutOption.addEventListener("click", () => {
    mostrarMensagem(
        "O login ainda não está conectado. Nenhuma sessão foi encerrada."
    );

    profileDropdown.classList.add("hidden");
    profileButton.setAttribute("aria-expanded", "false");
});


/*================= 15. TECLA ESC E INICIALIZAÇÃO ================= */
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        fecharMenu();
        profileDropdown.classList.add("hidden");
        profileButton.setAttribute("aria-expanded", "false");
    }
});

/*Abre a página indicada no endereço do navegador. */
navegarPara(obterPaginaAtual(), false);

console.log("Missionário: aplicativo carregado com sucesso!");