import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const db = await open({
    filename: "./banco.db",
    driver: sqlite3.Database,
});

async function addEtude(nome, desc) {
    await db.run(
        `CREATE TABLE IF NOT EXISTS etude (
            id INTEGER PRIMARY KEY,
            nome TEXT NOT NULL,
            desc TEXT)
        `);
    await db.run(`
        INSERT INTO etude (nome, desc)
        VALUES (?,?)`,
        [nome, desc]
    );
};

async function addEtapa(etude_id, nome, desc, timer) {
    await db.run(`
        CREATE TABLE IF NOT EXISTS etapa (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        etude_id INTEGER NOT NULL,
        nome TEXT NOT NULL,
        desc TEXT,
        timer INTEGER,
        FOREIGN KEY (etude_id) REFERENCES etude(id))
        `);

    await db.run(`
        INSERT INTO etapa (etude_id, nome, desc, timer)
        VALUES (?,?,?,?)`,
        [etude_id, nome, desc, timer]
    );
}

//criar etude
app.post("/etude", async (req, res) => {
    try {
        const { nome, desc } = req.body;
        await addEtude(nome, desc);

        res.status(201).send("Estudo cadastrado.");
    }
    catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(500).send("Estudo não cadastado.");
    }
});

//criar etapa
app.post("/etude/etapa/:id", async (req, res) => {
    try {
        const etude_id = req.params.id;
        const { nome, desc, timer } = req.body;
        await addEtapa(etude_id, nome, desc, timer);

        res.status(201).send("Etapa cadastrada")
    } catch (erro) {
        res.status(500).send("Etapa não cadastrada.");
    }
})

//pegar todos os etudes
app.get("/etude", async (req, res) => {
    try {
        const etudes = await db.all(`SELECT * FROM etude`);
        res.json(etudes);
    } catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(404).send("Erro ao carregar os estudos");
    }
});

//pegar um etude para etude.html
app.get("/etude/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const etude = await db.get(`SELECT * FROM etude WHERE id = ?`, [id]);

        if (!etude) {
            return res.status(404).json({ erro: "Estudo não encontrado" })
        }

        res.json(etude);
    } catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(500).send("Erro ao carregar o estudo");
    }
});

//pegar todas as etapas
app.get("/etude/etapa/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const etapa = await db.all(`SELECT * FROM etapa WHERE etude_id = ?`, [id]);
        res.json(etapa);
    } catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(500).send("Erro ao carregar as etapas");
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000.");
});