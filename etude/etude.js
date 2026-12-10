let onEtapa = false;
let onEtude = false;

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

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

const formEtapa = document.getElementById("formEtapa");
formEtapa.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(formEtapa);
    const dados = Object.fromEntries(formData.entries());

    try {
        const resposta = await fetch(`http://localhost:3000/etude/etapa/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(dados) //vou escrever no método JSON os dados
        });

        if (resposta.ok) {
            formEtapa.reset();
            closeAddEtapa();
            getEtapas();
        }
    } catch (erro) {
        console.error("Erro ao salvar etapa:", erro);
    }
})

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
    window.location.href = "/";
};

// ----

async function getEtude() {
    const resposta = await fetch(`http://localhost:3000/etude/${id}`);
    const etude = await resposta.json();

    console.log(etude);

    // ----

    const titulo = document.getElementById("titulo");
    titulo.textContent = `${etude.nome}`;
};

async function getEtapas() {
    const resposta = await fetch(`http://localhost:3000/etude/etapa/${id}`);
    const etapas = await resposta.json();

    const sectEtapas = document.getElementById("sectEtapas");
    sectEtapas.innerHTML  = "";
    
    etapas.forEach((etapa) => {
        const article = document.createElement("article");
        article.innerHTML = `
        <h2>${etapa.nome}</h2>
        <p>${etapa.desc}</p>
        <h3>${etapa.timer}</h3>
        `;
        sectEtapas.appendChild(article);
    });
}

getEtude();
getEtapas();