import { useMemo, useState } from 'react';

const MONTHS = Array.from({ length: 24 }, (_, index) => index + 1);
const DAYS = [30, 60, 90, 120];

function localDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0);
}

function addMonthsClamped(date, amount) {
  const year = date.getFullYear();
  const monthIndex = date.getMonth() + amount;
  const targetYear = year + Math.floor(monthIndex / 12);
  const targetMonth = ((monthIndex % 12) + 12) % 12;
  const lastDay = new Date(targetYear, targetMonth + 1, 0).getDate();
  return new Date(targetYear, targetMonth, Math.min(date.getDate(), lastDay), 12, 0, 0);
}

function addDays(date, amount) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount, 12, 0, 0);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('ro-RO', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
}

function App() {
  const [manufacturingDate, setManufacturingDate] = useState(() => localDateValue(new Date()));
  const [activeTab, setActiveTab] = useState('months');
  const [copied, setCopied] = useState('');

  const baseDate = useMemo(() => parseLocalDate(manufacturingDate), [manufacturingDate]);
  const monthResults = useMemo(() => MONTHS.map((month) => ({ month, date: addMonthsClamped(baseDate, month) })), [baseDate]);
  const dayResults = useMemo(() => DAYS.map((days) => ({ days, date: addDays(baseDate, days) })), [baseDate]);

  async function copyDate(label, date) {
    try {
      await navigator.clipboard.writeText(formatDate(date));
      setCopied(label);
      window.setTimeout(() => setCopied(''), 1400);
    } catch {
      setCopied('Nu s-a putut copia');
      window.setTimeout(() => setCopied(''), 1800);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">T</div>
        <div className="brand-copy"><strong>TDV Calculator</strong><span>Calculator termene de valabilitate</span></div>
        <div className="offline-pill"><span className="online-dot" /> Offline</div>
      </header>

      <section className="intro">
        <div className="eyebrow">CALCUL RAPID</div>
        <h1>Calculează data TDV</h1>
        <p>Selectează data fabricației pentru a vedea automat datele calculate.</p>
      </section>

      <section className="date-panel" aria-label="Data fabricației">
        <label htmlFor="manufacturing-date">Data fabricației</label>
        <div className="date-input-wrap">
          <span className="calendar-icon" aria-hidden="true">▦</span>
          <input id="manufacturing-date" type="date" value={manufacturingDate} onChange={(event) => setManufacturingDate(event.target.value)} />
        </div>
        <div className="selected-date">Data selectată: <strong>{formatDate(baseDate)}</strong></div>
      </section>

      <div className="results-heading">
        <div><h2>Rezultate</h2><span>Actualizate automat</span></div>
        <button className="today-button" onClick={() => setManufacturingDate(localDateValue(new Date()))}>Astăzi</button>
      </div>

      <nav className="tabs" aria-label="Tip calcul">
        <button className={activeTab === 'months' ? 'tab active' : 'tab'} onClick={() => setActiveTab('months')}><span>▦</span> Luni <b>24</b></button>
        <button className={activeTab === 'days' ? 'tab active' : 'tab'} onClick={() => setActiveTab('days')}><span>◷</span> Zile <b>4</b></button>
      </nav>

      {activeTab === 'months' ? (
        <section className="result-grid" aria-label="Calcul pentru luni">
          {monthResults.map(({ month, date }) => (
            <button className="result-card" key={month} onClick={() => copyDate(`+${month} luni`, date)} aria-label={`Copiază data pentru plus ${month} luni`}>
              <span className="result-label">+{month} {month === 1 ? 'lună' : 'luni'}</span>
              <strong>{formatDate(date)}</strong>
              <span className="copy-hint">{copied === `+${month} luni` ? 'Copiat!' : 'Atinge pentru copiere'}</span>
            </button>
          ))}
        </section>
      ) : (
        <section className="day-list" aria-label="Calcul pentru zile">
          {dayResults.map(({ days, date }) => (
            <button className="day-card" key={days} onClick={() => copyDate(`+${days} zile`, date)}>
              <span className="day-badge">+{days}</span>
              <span className="day-date"><small>Data rezultată</small><strong>{formatDate(date)}</strong></span>
              <span className="copy-icon">{copied === `+${days} zile` ? '✓' : '⧉'}</span>
            </button>
          ))}
        </section>
      )}

      <aside className="notice">
        <span className="notice-icon">i</span>
        <p>Calculul este orientativ și pornește de la data fabricației. Pentru stabilirea termenului oficial de valabilitate, verifică întotdeauna informația indicată de producător.</p>
      </aside>

      <footer>TDV Calculator <span>•</span> Funcționează local pe dispozitiv</footer>
    </main>
  );
}

export default App;
