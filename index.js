import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(express.json());

const users = ["Ali", "Aziz", "Abbos"];


function renderPage(res, message = "") {
  const filePath = path.join(process.cwd(), "views", "user.html");

  fs.readFile(filePath, "utf8", (err, html) => {
    if (err) return res.status(500).send("Faylni o'qib bo'lmadi");

    const listItems = users.map((u) => `<li>${u}</li>`).join("");

    let finalHtml = html
      .replace("{{users}}", listItems)
      .replace("{{message}}", message);

    res.send(finalHtml);
  });
}

// GET
app.get("/users", (req, res) => {
  renderPage(res);
});

// POST
app.post("/users", (req, res) => {
  let name = req.body.name.trim();

  // Validation 1: Length < 3
  if (name.length < 3) {
    return res.status(400).send("Min 3 chars");
  }

  // Validation 2: Already exists
  if (users.includes(name)) {
    return res.status(400).send("Already exists");
  }

  // Valid → qo‘shamiz
  users.push(name);

  // Sahifaga pastda "Qo'shildi" ko‘rinadi
  renderPage(res, "Qo‘shildi!");
});
app.listen(4200, () => {
  console.log("Server is running http://localhost:4200");
});
