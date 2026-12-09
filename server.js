import express from "express";
import sqlite3 from "sqlite3";
import {open} from "sqlite";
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
            nome TEXT,
            desc TEXT)
        `);
    await db.run(`
        INSERT INTO etude (nome, desc)
        VALUES (?,?)`,
        [nome, desc]
        );
};

app.post("/etude", async (req, res) => {
    try {
        const {nome, desc} = req.body;
        await addEtude(nome, desc);
        
        res.status(201).send("Estudo cadastrado.");
    } 
    catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(500).send("Estudo não cadastado.");
    }
});

app.get("/etude", async (req, res) => {
    try {
        const etudes = await db.all(`SELECT * FROM etude`);
        res.json(etudes);
    } catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(404).send("Erro ao carregar os estudos");
    }
});

app.get("/etude/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const etude = await db.get(`SELECT * FROM etude WHERE id = ?`, [id]);

        if (!etude) {
            return res.status(404).jsom({erro: "Estudo não encontrado"})
        }

        res.json(etude);
    } catch (erro) {
        console.error("DETALHE DO ERRO: ", erro);
        res.status(500).send("Erro ao carregar o estudo");
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000.");
})