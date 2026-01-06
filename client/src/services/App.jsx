import React, { useState, useEffect } from "react";
import { fetchHackathons, sendNewsletterEmail } from "./opi";

const HackathonItem = ({ hackathon }) => (
  <li style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
    <h3>{hackathon.name}</h3>
    <p>
      {hackathon.date} | {hackathon.location}
    </p>
  </li>
);

const App = () => {
  const [hackathons, setHackathons] = useState([]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchHackathons().then((data) => setHackathons(data));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const result = await sendNewsletterEmail(email);

    if (result.error) {
      setMessage(`Błąd: ${result.error}`);
    } else {
      setMessage(result.message);
      setEmail("");
    }
  };

  return (
    <div style={{ fontFamily: "Arial", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Lista Hackathonów</h1>

      <ul>
        {hackathons.map((h) => (
          <HackathonItem key={h.id} hackathon={h} />
        ))}
      </ul>

      <hr />

      <div style={{ marginLeft: "30%" }}>
        <h2>Zapisz się na Newsletter</h2>
        <form onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Twój e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: "8px", marginRight: "10px" }}
          />
          <button type="submit" style={{ padding: "8px 16px" }}>
            Zapisz się
          </button>
        </form>
        {message && <p style={{ color: "blue" }}>{message}</p>}
      </div>
    </div>
  );
};

export default App;
