let onConfig = false;

function createConfig() {
    const div = document.createElement("div");
    div.classList.add("hide");
    div.id = "changeConfig";
    div.innerHTML = `
        <h2>Configurações</h2>
        <button type="button" onclick="closeConfig()"><img class="icon" src="imagens/close.png" alt="x"></button>
    `;
    document.body.prepend(div);
};

createConfig();

// ----

function openConfig() {
    if (onEtapa == false && onEtude == false) {
        const changeConfig = document.getElementById("changeConfig");
        const overlay = document.getElementById("overlay");
        changeConfig.classList.add("show");
        changeConfig.classList.remove("hide");
        overlay.classList.add("overlay");
        onConfig = true;
    };
};



function closeConfig() {
    const changeConfig = document.getElementById("changeConfig");
    const overlay = document.getElementById("overlay");
    changeConfig.classList.add("hide");
    changeConfig.classList.remove("show");
    overlay.classList.remove("overlay");
    onConfig = false;
};

// ---- ao iniciar (tirando o código da primeira linha);