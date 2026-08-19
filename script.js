* =========================================================
   PROJETO LED RGB
   JavaScript
========================================================= */


/* =========================================================
   MENU MOBILE
========================================================= */

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Fechar menu"
                : "Abrir menu"
        );

    });


    // Fecha o menu quando o usuário clica em um link

    const menuLinks =
        document.querySelectorAll(".navigation a");

    menuLinks.forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Abrir menu"
            );

        });

    });

}


/* =========================================================
   SIMULADOR DE TEMPERATURA
========================================================= */

const temperature =
    document.getElementById("temperature");

const targetTemperature =
    document.getElementById("target-temperature");

const targetValue =
    document.getElementById("target-value");

const simulateButton =
    document.getElementById("simulate-button");

const statusLight =
    document.getElementById("status-light");

const statusTitle =
    document.getElementById("status-title");

const statusDescription =
    document.getElementById("status-description");


/* Temperatura inicial */
let currentTemperature = 25;


/* =========================================================
   TEMPERATURA DESEJADA
========================================================= */

if (targetTemperature && targetValue) {

    targetTemperature.addEventListener("input", () => {

        targetValue.textContent =
            `${targetTemperature.value}°C`;

        updateRGBStatus();

    });

}


/* =========================================================
   DISPLAY DA TEMPERATURA
========================================================= */

function updateTemperatureDisplay() {

    if (!temperature) {
        return;
    }

    temperature.textContent =
        `${currentTemperature.toFixed(1)}°C`;

}


/* =========================================================
   STATUS DO LED RGB
========================================================= */

/*
   🔵 Azul = aquecendo
   🟢 Verde = temperatura adequada
   🔴 Vermelho = temperatura elevada

   O sistema NÃO faz resfriamento automático.
*/

function updateRGBStatus() {

    if (
        !statusLight ||
        !statusTitle ||
        !statusDescription ||
        !targetTemperature
    ) {
        return;
    }

    const target =
        Number(targetTemperature.value);


    statusLight.classList.remove(
        "blue",
        "green",
        "red"
    );


    /* 🔵 TEMPERATURA BAIXA */

    if (currentTemperature < target - 1) {

        statusLight.classList.add("blue");

        statusTitle.textContent =
            "Aquecendo a água";

        statusDescription.textContent =
            "A temperatura está abaixo do objetivo. " +
            "O sistema está aquecendo a água através " +
            "da circulação pelo coletor solar.";

    }


    /* 🟢 TEMPERATURA ADEQUADA */

    else if (
        currentTemperature >= target - 1 &&
        currentTemperature <= target + 1
    ) {

        statusLight.classList.add("green");

        statusTitle.textContent =
            "Temperatura adequada";

        statusDescription.textContent =
            "A temperatura da água está próxima do objetivo. " +
            "O sistema reduz ou interrompe o aquecimento.";

    }


    /* 🔴 TEMPERATURA ELEVADA */

    else {

        statusLight.classList.add("red");

        statusTitle.textContent =
            "Temperatura elevada";

        statusDescription.textContent =
            "A temperatura está acima do objetivo. " +
            "O aquecimento está desligado para evitar " +
            "o aumento da temperatura.";

    }

}


/* =========================================================
   SIMULAÇÃO
========================================================= */

function simulateStep() {

    if (!targetTemperature) {
        return;
    }

    const target =
        Number(targetTemperature.value);


    /*
       Se estiver abaixo do objetivo,
       o sistema aquece.
    */

    if (currentTemperature < target) {

        currentTemperature += 0.1;


        /*
           Evita ultrapassar a temperatura desejada.
        */

        if (currentTemperature > target) {
            currentTemperature = target;
        }

    }


    currentTemperature =
        Math.round(currentTemperature * 10) / 10;


    updateTemperatureDisplay();
    updateRGBStatus();

}


/* =========================================================
   SIMULAÇÃO AUTOMÁTICA
========================================================= */

let simulationInterval = null;


function startSimulation() {

    if (simulationInterval) {

        clearInterval(
            simulationInterval
        );

    }


    simulationInterval =
        setInterval(() => {

            simulateStep();

        }, 1000);

}


/* =========================================================
   BOTÃO SIMULAR
========================================================= */

if (
    simulateButton &&
    targetTemperature
) {

    simulateButton.addEventListener(
        "click",
        () => {

            simulateStep();

            startSimulation();

        }
    );

}


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

if (
    targetTemperature &&
    targetValue
) {

    targetValue.textContent =
        `${targetTemperature.value}°C`;

}


updateTemperatureDisplay();
updateRGBStatus();


/* =========================================================
   INICIA SIMULAÇÃO AUTOMÁTICA
========================================================= */

if (
    simulateButton &&
    targetTemperature
) {

    startSimulation();

}


/* =========================================================
   ACESSIBILIDADE DO SLIDER
========================================================= */

if (targetTemperature) {

    targetTemperature.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "ArrowLeft" ||
                event.key === "ArrowRight"
            ) {

                setTimeout(() => {

                    if (targetValue) {

                        targetValue.textContent =
                            `${targetTemperature.value}°C`;

                    }

                    updateRGBStatus();

                }, 0);

            }

        }
    );

}


/* =========================================================
   MENSAGENS NO CONSOLE
========================================================= */

console.log(
    "🌈 Projeto LED RGB carregado com sucesso!"
);

console.log(
    "☀️ Sistema de aquecimento solar inicializado."
);

console.log(
    "🤖 Sistema de controle por sensores inicializado."
);

console.log(
    "🌡️ Simulador de temperatura iniciado."
);

/* =========================================================
   EFEITO DE APARECIMENTO DAS SEÇÕES
========================================================= */

const animatedElements =
    document.querySelectorAll(
        ".card, " +
        ".robot-card, " +
        ".concept, " +
        ".science-box, " +
        ".system-step, " +
        ".impact-grid article, " +
        ".accessibility-list article"
    );


/*
   Verifica se o navegador suporta IntersectionObserver.
*/

if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    animatedElements.forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(25px)";

        element.style.transition =
            "opacity 0.6s ease, transform 0.6s ease";

        observer.observe(element);

    });

}


/* =========================================================
   HEADER AO ROLAR A PÁGINA
========================================================= */

const header =
    document.querySelector(".header");


window.addEventListener("scroll", () => {

    if (!header) {
        return;
    }


    if (window.scrollY > 50) {

        header.style.background =
            "rgba(4, 7, 13, 0.96)";

        header.style.boxShadow =
            "0 5px 25px rgba(0, 0, 0, 0.25)";

    }

    else {

        header.style.background =
            "rgba(7, 11, 20, 0.85)";

        header.style.boxShadow =
            "none";

    }

});


/* =========================================================
   ATUALIZAÇÃO AUTOMÁTICA DO SIMULADOR
========================================================= */

s
/*
   Faz a simulação evoluir automaticamente.
*/

function startSimulation() {

    if (simulationInterval) {
        clearInterval(simulationInterval);
    }


    simulationInterval = setInterval(() => {

        const target =
            Number(targetTemperature.value);


        if (currentTemperature < target) {

            currentTemperature += 0.1;

        }

        else if (currentTemperature > target + 1) {

            currentTemperature -= 0.1;

        }


        updateTemperatureDisplay();

        updateRGBStatus();

    }, 1000);

}


/*
   Inicia a simulação automática
*/

if (
    simulateButton &&
    targetTemperature
) {

    startSimulation();

}


/* =========================================================
   ACESSIBILIDADE DO SIMULADOR
========================================================= */

if (targetTemperature) {

    targetTemperature.addEventListener(
        "keydown",
        event => {

            /*
               Permite controlar o slider
               utilizando teclado.
            */

            if (
                event.key === "ArrowLeft" ||
                event.key === "ArrowRight"
            ) {

                setTimeout(() => {

                    targetValue.textContent =
                        `${targetTemperature.value}°C`;

                    updateRGBStatus();

                }, 0);

            }

        }
    );

}


/* =========================================================
   MENSAGEM NO CONSOLE
========================================================= */

console.log(
    "🌈 Projeto LED RGB carregado com sucesso!"
);

console.log(
    "☀️ Sistema de aquecimento solar inicializado."
);

console.log(
    "🤖 Sistema de controle por sensores inicializado."
);s

const rgbLed = document.getElementById("rgb-led");

const rgbRedButton =
    document.getElementById("rgb-red");

const rgbGreenButton =
    document.getElementById("rgb-green");

const rgbBlueButton =
    document.getElementById("rgb-blue");

const rgbOffButton =
    document.getElementById("rgb-off");


/*
   Função responsável por alterar a cor
   do LED RGB na interface.
*/

function setRGBColor(color) {

    if (!rgbLed) {
        return;
    }

    rgbLed.classList.remove(
        "rgb-red",
        "rgb-green",
        "rgb-blue",
        "rgb-off"
    );

    rgbLed.classList.add(color);

}


/* =========================================================
   BOTÃO VERMELHO
========================================================= */

if (rgbRedButton) {

    rgbRedButton.addEventListener("click", () => {

        setRGBColor("rgb-red");

    });

}


/* =========================================================
   BOTÃO VERDE
========================================================= */

if (rgbGreenButton) {

    rgbGreenButton.addEventListener("click", () => {

        setRGBColor("rgb-green");

    });

}


/* =========================================================
   BOTÃO AZUL
========================================================= */

if (rgbBlueButton) {

    rgbBlueButton.addEventListener("click", () => {

        setRGBColor("rgb-blue");

    });

}


/* =========================================================
   DESLIGAR LED
========================================================= */

if (rgbOffButton) {

    rgbOffButton.addEventListener("click", () => {

        setRGBColor("rgb-off");

    });

}


/* =========================================================
   LED RGB AUTOMÁTICO
========================================================= */

/*
   O LED acompanha a temperatura da piscina:

   🔵 Azul   = água fria
   🟢 Verde  = temperatura adequada
   🔴 Vermelho = água quente
*/

function updateRGBStatus() {

    if (
        !statusLight ||
        !statusTitle ||
        !statusDescription ||
        !targetTemperature
    ) {
        return;
    }

    const target =
        Number(targetTemperature.value);

    /*
       Remove as classes anteriores
    */

    statusLight.classList.remove(
        "blue",
        "green",
        "red"
    );


    /*
       🔵 TEMPERATURA BAIXA
       Água ainda está fria.
    */

    if (currentTemperature < target - 1) {

        statusLight.classList.add("blue");

        statusTitle.textContent =
            "Aquecimento ativado";

        statusDescription.textContent =
            "A temperatura está abaixo do objetivo. " +
            "O sistema está aquecendo a água através da circulação " +
            "pelo coletor solar.";

    }


    /*
       🟢 TEMPERATURA ADEQUADA
    */

    else if (
        currentTemperature >= target - 1 &&
        currentTemperature <= target + 1
    ) {

        statusLight.classList.add("green");

        statusTitle.textContent =
            "Temperatura adequada";

        statusDescription.textContent =
            "A temperatura da água está próxima do objetivo. " +
            "O sistema pode reduzir ou interromper o aquecimento.";

    }


    /*
       🔴 TEMPERATURA ALTA
    */

    else {

        statusLight.classList.add("red");

        statusTitle.textContent =
            "Temperatura elevada";

        statusDescription.textContent =
            "A temperatura está acima do objetivo. " +
            "O sistema deve interromper o aquecimento.";

    }

}
