const express = require('express');
const cors = require('cors');
const R = require('ramda'); // [cite: 68]
const { Maybe } = require('./monads');

const app = express();
app.use(cors());
app.use(express.json());

// Baza danych hackathonów (zbiór obiektów - Kategoria Set )
const hackathons = [
    { id: 1, name: "HackYeh", city: "Kraków", type: "Onsite", date: "2025-09-30", url: "https://hackyeh.pl" },
    { id: 2, name: "Warsaw Hack", city: "Warszawa", type: "Hybrid", date: "2025-11-15", url: "https://example.com" },
    { id: 3, name: "Code Rzeszów", city: "Rzeszów", type: "Onsite", date: "2025-12-10", url: "https://example.com" },
    { id: 4, name: "Online Global", city: "Online", type: "Online", date: "2026-01-20", url: "https://example.com" }
];

// Funkcja czysta do pobierania danych 
const getHackathons = () => hackathons;

// Endpoint: Pobierz wszystkie
app.get('/api/hackathons', (req, res) => {
    // Użycie funktora (map) na tablicy 
    const data = getHackathons();
    res.json(data);
});

// Endpoint: Newsletter z wykorzystaniem Monady Maybe 
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;

    // Definiujemy funkcję walidującą
    const isValidEmail = (e) => e && e.includes('@') ? e : null;

    // Monada Maybe zabezpiecza przed null/undefined [cite: 439, 452]
    const maybeEmail = Maybe.fromNullable(email)
        .map(isValidEmail); // Funktor mapuje wartość w kontenerze [cite: 389]

    if (maybeEmail.isNothing()) {
        return res.status(400).json({ message: "Nieprawidłowy lub pusty email." });
    }

    // W scenariuszu "Just" pobieramy wartość bezpiecznie
    const validEmail = maybeEmail.getOrElse("brak");
    console.log(`Zapisano do newslettera: ${validEmail}`);
    
    res.json({ message: `Dziękujemy za zapisanie: ${validEmail}` });
});

app.listen(3001, () => console.log('Server running on port 3001'));