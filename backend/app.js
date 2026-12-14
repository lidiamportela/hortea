import fs from "node:fs/promises";
import express from "express";

const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// função para ler um ficheiro json
async function readData(file) {
  const fileContent = await fs.readFile(`./data/${file}`);
  return JSON.parse(fileContent);
}

// GET: devolve o menu
app.get("/menu", async (req, res) => {
  const menu = await readData("menu.json");
  res.status(200).json({ menu });
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/menu");
});