import { iniciarNavegacao } from "./navigation.js";
import { criarCalendario } from "./calendar.js";
import { mensagens, criarMensagens } from "./messages.js";
import { criarPainel } from "./dashboard.js";
import { criarModulos } from "./modules.js";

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

document.getElementById("currentYear").textContent = new Date().getFullYear();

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

//Instância dos módulos, calendário, mensagens e painel.
const calendario = criarCalendario({
    eventos,
    hoje,
    escaparHTML,
    formatarData
});

const mensagensUI = criarMensagens({
    pageContent,
    menuMessageCount,
    escaparHTML,
    mostrarMensagem
});

const painel = criarPainel({
    calcularProgresso,
    eventos,
    mensagens,
    hoje,
    escaparHTML,
    formatarHoras,
    videoSemanal
});

const modulosUI = criarModulos({
    paginasModulos,
    escaparHTML,
    renderizarPainel: painel.renderizarPainel
});


/*================= 11. EXIBIR A PÁGINA ESCOLHIDA =================*/
function renderizarPagina(pagina) {
    if (pagina === "painel") {
        pageContent.innerHTML = painel.renderizarPainel();
    } else if (pagina === "mensagens") {
        pageContent.innerHTML = mensagensUI.renderizarMensagens();
    } else if (pagina === "calendario") {
        pageContent.innerHTML = calendario.renderizar();
    } else {
        pageContent.innerHTML = modulosUI.renderizarModulo(pagina);
    }

    mensagensUI.atualizarContadorMensagens();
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

    /*Navegação entre módulos.*/
    if (botao.dataset.go) {
        navegarPara(botao.dataset.go);
        return;
    }

    /*Abrir mensagem completa.*/
    if (botao.dataset.messageId) {
        mensagensUI.abrirMensagem(botao.dataset.messageId);
        return;
    }

    /*Ações demonstrativas dos módulos.*/
    if (botao.dataset.demo) {
        mostrarMensagem(botao.dataset.demo);
        return;
    }

   /*Verifica se o clique pertence ao calendário.
   * Se pertencer, atualiza a exibição e encerra o tratamento.*/
    if (calendario.tratarClique(botao)) {
        pageContent.innerHTML = calendario.renderizar();
        return;
    }

    /*Vídeo: abre o endereço quando for cadastrado.*/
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
        mensagensUI.marcarTodasComoLidas();
        
        renderizarPagina("mensagens");
        
        mostrarMensagem("Todas as mensagens foram marcadas como lidas.");
        return;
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


/*
 * Inicia a navegação do Missionário.
 * A função renderizarPagina é chamada sempre
 * que o usuário abre uma página.
 */

const navegarPara = iniciarNavegacao(renderizarPagina);
console.log("Missionário: aplicativo carregado com sucesso!");