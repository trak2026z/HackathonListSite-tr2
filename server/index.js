const express = require("express");
const cors = require("cors");
const { hackathons } = require("./data/hackathons");
const { validateEmail } = require("./lib/validation");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/hackathons", (req, res) => {
  res.json(hackathons);
});

app.post("/subscribe", (req, res) => {
  const { email } = req.body;

  if (!validateEmail(email)) {
    return res.status(400).json({ error: "Niepoprawny format adresu e-mail." });
  }

  console.log(`[SIDE EFFECT] Zapisano do newslettera: ${email}`);

  res.json({ message: "Dziękujemy za zapisanie się do newslettera!" });
});

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
