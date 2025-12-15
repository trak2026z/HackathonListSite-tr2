const express = require("express");
const cors = require("cors");
const R = require("ramda");
const { Maybe } = require("./monads");

const app = express();
app.use(cors());
app.use(express.json());

const hackathons = [
  {
    id: 1,
    name: "HackYeh",
    city: "Kraków",
    type: "Onsite",
    date: "2025-09-30",
    url: "https://hackyeh.pl",
  },
  {
    id: 2,
    name: "Warsaw Hack",
    city: "Warszawa",
    type: "Hybrid",
    date: "2025-11-15",
    url: "https://example.com",
  },
  {
    id: 3,
    name: "Code Rzeszów",
    city: "Rzeszów",
    type: "Onsite",
    date: "2025-12-10",
    url: "https://example.com",
  },
  {
    id: 4,
    name: "Online Global",
    city: "Online",
    type: "Online",
    date: "2026-01-20",
    url: "https://example.com",
  },
];

const getHackathons = () => hackathons;

app.get("/api/hackathons", (req, res) => {
  const data = getHackathons();
  res.json(data);
});

app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;

  const isValidEmail = (e) => (e && e.includes("@") ? e : null);

  const maybeEmail = Maybe.fromNullable(email).map(isValidEmail);

  if (maybeEmail.isNothing()) {
    return res.status(400).json({ message: "Nieprawidłowy lub pusty email." });
  }

  const validEmail = maybeEmail.getOrElse("brak");
  console.log(`Zapisano do newslettera: ${validEmail}`);

  res.json({ message: `Dziękujemy za zapisanie: ${validEmail}` });
});

app.listen(3001, () => console.log("Server running on port 3001"));
