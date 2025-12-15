import React, { useState, useEffect } from 'react';
import * as R from 'ramda';

const getValue = e => e.target.value;

const filterByField = R.curry((field, value, item) => {
    if (!value) return true;
    return item[field].toLowerCase().includes(value.toLowerCase());
});

function App() {
  const [hackathons, setHackathons] = useState([]);
  const [filterCity, setFilterCity] = useState('');
  const [filterType, setFilterType] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/hackathons')
      .then(res => res.json())
      .then(data => setHackathons(data))
      .catch(err => console.error(err));
  }, []);

  const processedHackathons = R.filter(
    R.allPass([
      filterByField('city', filterCity),
      filterByField('type', filterType)
    ])
  )(hackathons);

  const handleNewsletter = () => {
    fetch('http://localhost:3001/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
    })
    .then(res => res.json())
    .then(data => setMsg(data.message))
    .catch(err => setMsg("Błąd połączenia"));
  };

  return (
    <div className="App">
      <h1>📅 Nadchodzące Hackathony (Polska i okolice)</h1>

      <div className="filters">
        <h3>Filtry (Currying & Pure Functions)</h3>
        <input
            placeholder="Filtruj po mieście..."
            onChange={R.pipe(getValue, setFilterCity)}
        />
        <select onChange={R.pipe(getValue, setFilterType)}>
            <option value="">Wszystkie typy</option>
            <option value="Onsite">Stacjonarne</option>
            <option value="Online">Online</option>
            <option value="Hybrid">Hybrydowe</option>
        </select>
      </div>

      <div>
        {processedHackathons.map(h => (
          <div key={h.id} className="card">
            <h2>{h.name}</h2>
            <p>📍 Miasto: {h.city} | 💻 Typ: {h.type}</p>
            <p>📅 Data: {h.date}</p>
            <a href={h.url} target="_blank">Strona organizatora -></a>
          </div>
        ))}
      </div>

      <div className="newsletter">
        <h3>Newsletter (Obsługiwany przez Monadę Maybe na backendzie)</h3>
        <input
            value={email}
            onChange={R.pipe(getValue, setEmail)}
            placeholder="Twój email"
        />
        <button onClick={handleNewsletter}>Zapisz się</button>
        <p>{msg}</p>
      </div>
    </div>
  );
}

export default App;
