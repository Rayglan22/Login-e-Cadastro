const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "teste",
    password: "123456",
    database: "login_db"
});

db.connect(err => {
    if (err) {
        console.log("Erro ao conectar no banco ❌");
    } else {
        console.log("Banco conectado com sucesso ✅");
    }
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.json({ mensagem: "Preencha todos os campos ⚠️" });
    }

    const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?";

    db.query(sql, [email, senha], (err, result) => {
        if (err) return res.json({ mensagem: "Erro no servidor ❌" });

        if (result.length > 0) {
            res.json({ mensagem: "Login OK ✅" });
        } else {
            res.json({ mensagem: "Email ou senha inválidos ❌" });
        }
    });
});

// CADASTRO
app.post("/cadastro", (req, res) => {
    const { nome, email, senha } = req.body;

    console.log("Recebi:", nome, email, senha);

    if (!nome || !email || !senha) {
        return res.json({ mensagem: "Preencha todos os campos ⚠️" });
    }

    const checkSql = "SELECT * FROM usuarios WHERE email = ?";

    db.query(checkSql, [email], (err, result) => {
        if (err) return res.json({ mensagem: "Erro no servidor ❌" });

        if (result.length > 0) {
            return res.json({ mensagem: "Email já cadastrado ⚠️" });
        }

        const insertSql = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";

        db.query(insertSql, [nome, email, senha], (err, result) => {
            if (err) {
                return res.json({ mensagem: "Erro ao cadastrar ❌" });
            }

            res.json({ mensagem: "Cadastro realizado com sucesso ✅" });
        });
    });
});

// SERVIDOR
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000 🚀");
});