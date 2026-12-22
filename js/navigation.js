/*
navigation.js
Responsável pelo menu e pela navegação.
*/

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const breadcrumb = document.getElementById("breadcrumbCurrent");
const profileButton = document.getElementById("profileButton");
const profileDropdown = document.getElementById("profileDropdown");

export const nomesPaginas = {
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

export function obterPaginaAtual() {
    const parametros = new URLSearchParams(window.location.search);
    const pagina = parametros.get("pagina");

    return Object.hasOwn(nomesPaginas, pagina)
        ? pagina
        : "painel";
}

function fecharMenu() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
}

function atualizarMenu(pagina) {
    document.querySelectorAll(".nav-link").forEach(link => {
        const ativo = link.dataset.page === pagina;

        link.classList.toggle("active", ativo);

        if (ativo) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

/*
Recebe uma função do script.js.
Assim, este arquivo navega sem precisar conhecer
os detalhes de cada página.
 */
export function iniciarNavegacao(aoNavegar) {
    function navegar(pagina, registrarHistorico = true) {
        if (!Object.hasOwn(nomesPaginas, pagina)) {
            pagina = "painel";
        }

        if (registrarHistorico) {
            const url = new URL(window.location.href);
            url.searchParams.set("pagina", pagina);

            window.history.pushState(
                { pagina },
                "",
                url.pathname + url.search + url.hash
            );
        }

        atualizarMenu(pagina);

        breadcrumb.textContent = nomesPaginas[pagina];
        document.title = `${nomesPaginas[pagina]} | Missionário`;

        fecharMenu();
        profileDropdown.classList.add("hidden");
        profileButton.setAttribute("aria-expanded", "false");

        aoNavegar(pagina);

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-page]").forEach(link => {
        link.addEventListener("click", evento => {
            evento.preventDefault();
            navegar(link.dataset.page);
        });
    });

    menuToggle.addEventListener("click", () => {
        if (sidebar.classList.contains("open")) {
            fecharMenu();
        } else {
            sidebar.classList.add("open");
            sidebarOverlay.classList.remove("hidden");
            menuToggle.setAttribute("aria-expanded", "true");
        }
    });

    sidebarOverlay.addEventListener("click", fecharMenu);

    window.addEventListener("popstate", () => {
        navegar(obterPaginaAtual(), false);
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            fecharMenu();
            profileDropdown.classList.add("hidden");
            profileButton.setAttribute("aria-expanded", "false");
        }
    });

    //Abre a página correspondente ao endereço atual.
    navegar(obterPaginaAtual(), false);

    //Entrega a função de navegação ao restante do aplicativo.
    return navegar;
}