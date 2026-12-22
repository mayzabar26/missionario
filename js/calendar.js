/*
 * calendar.js
 * Responsável por exibir e controlar o calendário.
 *
 * Os dados e as funções auxiliares são recebidos
 * do script.js. Assim, evitamos duplicar código.
 */

export function criarCalendario({
    eventos,
    hoje,
    escaparHTML,
    formatarData
}) {
    // Estado interno do calendário.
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
        return eventos.filter(evento =>
            mesmaData(evento.data, data)
        );
    }

    function renderizar() {
        const ano = mesExibido.getFullYear();
        const mes = mesExibido.getMonth();

        const primeiroDia = new Date(ano, mes, 1);
        const ultimoDia = new Date(ano, mes + 1, 0);

        //Faz a semana começar na segunda-feira.
        const deslocamento = (primeiroDia.getDay() + 6) % 7;
        const totalDias = ultimoDia.getDate();

        const nomeMes = new Intl.DateTimeFormat("pt-BR", {
            month: "long",
            year: "numeric"
        }).format(mesExibido);

        let diasHTML = "";

        //Espaços antes do primeiro dia do mês.
        for (let i = 0; i < deslocamento; i++) {
            diasHTML += `
                <button
                    class="calendar-day"
                    disabled
                    aria-hidden="true">
                </button>
            `;
        }

        //Cria os botões dos dias do mês.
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

        //Completa a última semana com espaços vazios.
        const totalCelulas = deslocamento + totalDias;
        const celulasRestantes = (7 - (totalCelulas % 7)) % 7;

        for (let i = 0; i < celulasRestantes; i++) {
            diasHTML += `
                <button
                    class="calendar-day"
                    disabled
                    aria-hidden="true">
                </button>
            `;
        }

        const eventosMes = eventos.filter(evento =>
            evento.data.getFullYear() === ano
            && evento.data.getMonth() === mes
        );

        let detalheHTML = "";

        //Mostra os eventos do dia selecionado.
        if (dataSelecionada) {
            const eventosDia = obterEventosDoDia(dataSelecionada);

            detalheHTML = `
                <div class="calendar-event-details">
                    <h3>${escaparHTML(formatarData(dataSelecionada))}</h3>

                    ${eventosDia.length
                        ? eventosDia.map(evento => `
                            <article
                                class="event-item"
                                style="margin-bottom: 14px;">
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
                            <p>
                                Nenhum evento demonstrativo cadastrado
                                para este dia.
                            </p>
                        `
                    }
                </div>
            `;
        } else {
            //Sem dia selecionado, mostra os eventos do mês.
            detalheHTML = `
                <div class="calendar-event-details">
                    <h3>Eventos deste mês</h3>

                    ${eventosMes.length
                        ? eventosMes.map(evento => `
                            <article
                                class="event-item"
                                style="margin-bottom: 14px;">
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
                            <p>
                                Não há eventos demonstrativos
                                cadastrados neste mês.
                            </p>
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
                    Os eventos exibidos atualmente são exemplos de
                    demonstração, não datas oficiais do BYU-Pathway.
                </div>

                <div class="calendar-toolbar">
                    <h2>${escaparHTML(
                        nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1)
                    )}</h2>

                    <div class="calendar-controls">
                        <button
                            type="button"
                            id="previousMonth"
                            aria-label="Mês anterior">←</button>

                        <button
                            type="button"
                            id="currentMonth"
                            aria-label="Voltar para o mês atual">Hoje</button>

                        <button
                            type="button"
                            id="nextMonth"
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

    /*
     * Processa os cliques nos dias e nos controles do calendário.
     * Retorna true se o botão pertencer ao calendário.
     */
    function tratarClique(botao) {
        if (botao.dataset.calendarDay) {
            const dia = Number(botao.dataset.calendarDay);

            dataSelecionada = new Date(
                mesExibido.getFullYear(),
                mesExibido.getMonth(),
                dia
            );

            return true;
        }

        if (botao.id === "previousMonth") {
            mesExibido = new Date(
                mesExibido.getFullYear(),
                mesExibido.getMonth() - 1,
                1
            );

            dataSelecionada = null;
            return true;
        }

        if (botao.id === "nextMonth") {
            mesExibido = new Date(
                mesExibido.getFullYear(),
                mesExibido.getMonth() + 1,
                1
            );

            dataSelecionada = null;
            return true;
        }

        if (botao.id === "currentMonth") {
            mesExibido = new Date(
                hoje.getFullYear(),
                hoje.getMonth(),
                1
            );

            dataSelecionada = null;
            return true;
        }

        return false;
    }

    //Disponibiliza somente as funções necessárias ao script.js.
    return {
        renderizar,
        tratarClique
    };
}