import { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [bill, setBill] = useState(1000);
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(2);
  const [round, setRound] = useState(false);
  const [name, setName] = useState("");
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bilo-history")) || [];
    } catch {
      return [];
    }
  });

  const amount = Math.max(0, Number(bill) || 0);
  const tipAmount = (amount * Math.max(0, Number(tip) || 0)) / 100;
  const total = amount + tipAmount;
  const share = total / Math.max(1, people);
  const finalShare = round ? Math.ceil(share) : share;

  const format = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(value);

  useEffect(() => {
    localStorage.setItem("bilo-history", JSON.stringify(history));
  }, [history]);

  function saveBill() {
    if (amount <= 0) {
      alert("Please enter a valid bill amount");
      return;
    }

    const newBill = {
      id: Date.now(),
      name: name.trim() || "Untitled bill",
      total,
      share: finalShare,
      people,
      tip,
      date: new Date().toLocaleDateString("en-IN"),
    };

    setHistory((old) => [newBill, ...old]);
    setName("");
  }

  function reset() {
    setBill(1000);
    setTip(10);
    setPeople(2);
    setRound(false);
    setName("");
  }

  function deleteBill(id) {
    setHistory((old) => old.filter((item) => item.id !== id));
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#home">
          <span>B</span> Bilo
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <button
            onClick={() =>
              document.getElementById("calculator").scrollIntoView()
            }
          >
            Split a bill
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <p className="eyebrow">TIP AND BILL SPLITTER</p>

          <h1>
            Split the bill.
            <span> Skip the arguments.</span>
          </h1>

          <p className="hero-text">
            Enter the bill, choose a tip and the number of people. Bilo shows
            exactly what each person pays, in rupees, and keeps a history of the
            bills you save.
          </p>

          <div className="hero-buttons">
            <button
              onClick={() =>
                document.getElementById("calculator").scrollIntoView()
              }
            >
              Try the calculator
            </button>

            <button
              className="secondary"
              onClick={() => document.getElementById("how").scrollIntoView()}
            >
              See how it works
            </button>
          </div>

          <div className="trust">
            ✓ Free to use &nbsp;&nbsp; ✓ No sign-up &nbsp;&nbsp; ✓ Works on your
            phone
          </div>
        </section>

        <section className="calculator" id="calculator">
          <div className="section-title">
            <h2>Bill calculator</h2>
            <button className="reset" onClick={reset}>
              Reset
            </button>
          </div>

          <label>Bill amount</label>
          <div className="money-input">
            <span>₹</span>
            <input
              type="number"
              min="0"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
            />
          </div>

          <label>Tip</label>
          <div className="tip-buttons">
            {[0, 5, 10, 15, 20].map((value) => (
              <button
                key={value}
                className={Number(tip) === value ? "active" : ""}
                onClick={() => setTip(value)}
              >
                {value}%
              </button>
            ))}
          </div>

          <div className="input-grid">
            <div>
              <label>Custom tip %</label>
              <input
                type="number"
                min="0"
                value={tip}
                onChange={(e) => setTip(e.target.value)}
              />
            </div>

            <div>
              <label>People</label>
              <div className="people-control">
                <button onClick={() => setPeople((p) => Math.max(1, p - 1))}>
                  −
                </button>

                <input
                  type="number"
                  min="1"
                  value={people}
                  onChange={(e) =>
                    setPeople(
                      Math.max(1, Math.floor(Number(e.target.value) || 1)),
                    )
                  }
                />

                <button onClick={() => setPeople((p) => Math.min(999, p + 1))}>
                  +
                </button>
              </div>
            </div>
          </div>

          <label className="round-option">
            <input
              type="checkbox"
              checked={round}
              onChange={(e) => setRound(e.target.checked)}
            />
            Round up each share to the next rupee
          </label>

          <div className="result">
            <div className="result-row">
              <span>Bill</span>
              <strong>{format(amount)}</strong>
            </div>

            <div className="result-row">
              <span>Tip ({tip}%)</span>
              <strong>{format(tipAmount)}</strong>
            </div>

            <div className="result-row total-row">
              <span>Total</span>
              <strong>{format(total)}</strong>
            </div>

            <div className="share">
              <div>
                <small>Each person pays</small>
                <h2>{format(finalShare)}</h2>
              </div>
              <small>for {people} people</small>
            </div>
          </div>

          <div className="save-area">
            <input
              type="text"
              placeholder="Name this bill, e.g. Friday dinner"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
            />
            <button onClick={saveBill}>Save bill</button>
          </div>

          <div className="history">
            <div className="section-title">
              <h3>History</h3>
              <button
                className="reset"
                onClick={() => {
                  if (window.confirm("Clear all saved bills?")) {
                    setHistory([]);
                  }
                }}
              >
                Clear all
              </button>
            </div>

            {history.length === 0 ? (
              <p className="empty">No saved bills yet.</p>
            ) : (
              history.map((item) => (
                <div className="history-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.date} · {item.people} people · {item.tip}% tip
                    </small>
                  </div>

                  <div className="history-amount">
                    <small>Total {format(item.total)}</small>
                    <strong>{format(item.share)} each</strong>
                  </div>

                  <button
                    className="delete"
                    onClick={() => deleteBill(item.id)}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="features" id="features">
          <p className="eyebrow">FEATURES</p>
          <h2>Everything a table of friends needs</h2>
          <p className="muted">
            Built for the moment the bill arrives and everyone reaches for their
            phone.
          </p>

          <div className="feature-grid">
            <article>
              <span>％</span>
              <h3>Tip presets and custom tips</h3>
              <p>Choose a preset or enter your own tip percentage.</p>
            </article>

            <article>
              <span>♙</span>
              <h3>Fair split by headcount</h3>
              <p>Split the bill equally between everyone.</p>
            </article>

            <article>
              <span>◷</span>
              <h3>Saved bill history</h3>
              <p>Save your bills and check them whenever you want.</p>
            </article>
          </div>
        </section>

        <section className="how" id="how">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Three steps, ten seconds</h2>

          <div className="steps">
            <article>
              <b>1</b>
              <h3>Enter the bill</h3>
              <p>Type the amount from your restaurant receipt.</p>
            </article>

            <article>
              <b>2</b>
              <h3>Choose tip and people</h3>
              <p>Select a tip and set the number of people.</p>
            </article>

            <article>
              <b>3</b>
              <h3>Pay your share</h3>
              <p>See how much each person needs to pay.</p>
            </article>
          </div>

          <div className="example">
            Example: ₹1,000 bill + 10% tip = ₹1,100. Split between 2 people =
            ₹550 each.
          </div>
        </section>

        <section className="faq">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions</h2>

          <details>
            <summary>How is each person's share calculated?</summary>
            <p>The bill plus tip is divided equally by the number of people.</p>
          </details>

          <details>
            <summary>Where is my history stored?</summary>
            <p>Saved bills are stored locally in your browser.</p>
          </details>

          <details>
            <summary>Can I use a custom tip?</summary>
            <p>Yes. Enter your preferred tip percentage.</p>
          </details>

          <details>
            <summary>Can I use Bilo on mobile?</summary>
            <p>Yes. Bilo is designed to work on mobile and desktop.</p>
          </details>
        </section>
      </main>

      <footer>
        <a className="logo" href="#home">
          <span>B</span> Bilo
        </a>
        <p>Tip and bill splitter. Built for simple bill splitting.</p>
      </footer>
    </div>
  );
}
