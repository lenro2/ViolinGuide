let onEtapa = false;
let onEtude = false;

function openAddEtapa() {
    if (onConfig == false) {
        const addEtapa = document.getElementById("addEtapa");
        const overlay = document.getElementById("overlay");
        addEtapa.classList.add("show");
        addEtapa.classList.remove("hide");
        overlay.classList.add("overlay");
        onEtapa = true;
    };
};

function closeAddEtapa() {
    const addEtapa = document.getElementById("addEtapa");
    const overlay = document.getElementById("overlay");
    addEtapa.classList.add("hide");
    addEtapa.classList.remove("show");
    overlay.classList.remove("overlay");
    onEtapa = false;
};

// ----

function backEstudo() {
    window.location.href = "../index.html";
};

// ----

async function getEtude() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const resposta = await fetch(`http://localhost:3000/etude/${id}`);
    const etude = await resposta.json();

    console.log(etude);

    // ----

    const titulo = document.getElementById("titulo");
    titulo.textContent = `${etude.nome}`;
};

getEtude();