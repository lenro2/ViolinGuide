let onConfig = false;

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