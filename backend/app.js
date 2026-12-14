import fs from "node:fs/promises";
import express from "express";
import bodyParser from "body-parser";

const app = express();

app.use(bodyParser.json());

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

// save data in a json file
async function saveData(file, data) {
  await fs.writeFile(`./data/${file}`, JSON.stringify(data, null, 2));
}

//--------- Menu ---------//
// GET: devolve o menu
app.get("/menu", async (req, res) => {
  const menu = await readData("menu.json");
  res.status(200).json({ menu });
});

//--------- Users ---------//
// POST: sign up
app.post("/signup", async (req, res) => {
  const users = await readData("users.json");
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(422).json({ message: "Invalid data." });
  }

  if (users.some((user) => user.email === email)) {
    return res.status(422).json({ message: "This email is already registered." });
  }

  // qq pessoa q se registe é 1 cliente(o gestor e a cozinha já existem em users.json)
  users.push({ name, email, password, role: "customer" });

  await saveData("users.json", users);
  res.status(200).json({ message: "User Inserted!" });
});


// 404
app.use((req, res) => {
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/menu");
});