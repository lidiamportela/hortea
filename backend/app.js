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

//--------- Users ---------//
// post: sign up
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

// post: login
app.post("/login", async (req, res) => {
  const users = await readData("users.json");
  const { email, password } = req.body;

  const found = users.find((user) => user.email === email && user.password === password);

  if (!found) {
    return res.status(422).json({ message: "Invalid credentials." });
  }

  // nunca devolvemos a pass.
  res.status(200).json({ name: found.name, email: found.email, role: found.role });
});

//--------- Menu ---------//
// get: devolve o menu
app.get("/menu", async (req, res) => {
  const menu = await readData("menu.json");
  res.status(200).json({ menu });
});

// post: o gestor insere 1 prato (categoria, nome e preço)
app.post("/menu", async (req, res) => {
  const menu = await readData("menu.json");
  const { category, name, price } = req.body;

  const categories = ["starter", "main", "dessert"];

  if (!categories.includes(category) || !name || !(Number(price) > 0)) {
    return res.status(422).json({ message: "Invalid dish data." });
  }

  menu.push({ id: menu.length + 1, category, name, price: Number(price) });

  await saveData("menu.json", menu);
  res.status(200).json({ message: "Dish Inserted!" });
});

//--------- Orders ---------//
// post: o cliente cria um pedido
app.post("/orders", async (req, res) => {
  const orders = await readData("orders.json");
  const { customerName, customerEmail, items } = req.body;

  if (!customerName || !customerEmail || !items || items.length === 0) {
    return res.status(422).json({ message: "The order has no items." });
  }

  const newOrder = {
    id: orders.length + 1,
    customerName,
    customerEmail,
    items,
    status: "pending",
  };

  orders.push(newOrder);

  await saveData("orders.json", orders);
  res.status(200).json({ message: "Order Inserted!" });
});

// get: devolve os pedidos (todos, ou só os de 1 cliente com ?email=...)
//(req.query é o nome q o Express dá ao objeto)
app.get("/orders", async (req, res) => {
  let orders = await readData("orders.json");

  if (req.query.email) {
    orders = orders.filter((order) => order.customerEmail === req.query.email);
  }

  res.status(200).json({ orders });
});

// put: a cozinha atualiza o estado de 1 pedido
app.put("/orders/:id", async (req, res) => {
  const orders = await readData("orders.json");
  const order = orders.find((o) => o.id === Number(req.params.id));

  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  const statuses = ["pending", "cooking", "delivered"];

  if (!statuses.includes(req.body.status)) {
    return res.status(422).json({ message: "Invalid status." });
  }

  order.status = req.body.status;

  await saveData("orders.json", orders);
  res.status(200).json({ message: "Order updated!" });
});


// 404
app.use((req, res) => {
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/menu");
});