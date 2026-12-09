let onEtude = false;
let onEtapa = false;

function openAddEtude() {
    if (onConfig == false) {
        const addEtude = document.getElementById("addEtude");
        const overlay = document.getElementById("overlay");
        addEtude.classList.add("show");
        addEtude.classList.remove("hide");
        overlay.classList.add("overlay");
        onEtude = true;
    };
};

const formEtude = document.getElementById("formEtude");
formEtude.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(formEtude);
    const dados = Object.fromEntries(formData.entries());

    try {
        const resposta = await fetch("http://localhost:3000/etude", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(dados) //oq estou enviando escrevendo no tipo json
        });

        if (resposta.ok) {
            formEtude.reset(); //Limpe os dados dos campos
            closeAddEtude();
            getEstudo();
        }

    } catch (erro) {
        console.error("Erro ao salvar estudo:", erro);
    };
});

function closeAddEtude() {
    const addEtude = document.getElementById("addEtude");
    const overlay = document.getElementById("overlay");
    addEtude.classList.add("hide");
    addEtude.classList.remove("show");
    overlay.classList.remove("overlay");
    onEtude = false;
};

// ----

document.addEventListener("DOMContentLoaded", getEstudo);

async function getEstudo() {
    try {
        const resposta = await fetch("http://localhost:3000/etude");
        const estudos = await resposta.json();


        const sectEstudos = document.getElementById("sectEstudos");
        sectEstudos.innerHTML = "";

        estudos.forEach((etude) => {
            const article = document.createElement("article");
            article.classList.add("articleEtude");
            article.innerHTML = `
                <h2>${etude.nome}</h2>
                <p>${etude.desc}</p>
                <h3>${etude.id}</h3>
            `;

            article.addEventListener("click", () => {
                const h3 = article.querySelector("h3");
                const id = h3.textContent.trim();
                window.location.href = `etude/etude.html?id=${id}`;
            });

            sectEstudos.appendChild(article);
        });
    } catch (erro) {
        console.error("Erro ao buscar estudos:", erro);
    };
};