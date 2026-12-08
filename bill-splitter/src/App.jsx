import { useState } from "react";
import History from "./History";

const money = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR" });

function BillInput({ bill, setBill }) {
  return (
    <label>
      Bill amount (₹)
      <input
        type="number"
        min="0"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />
    </label>
  );
}

function TipSelector({ tip, setTip }) {
  return (
    <>
      <div>
        {[5, 10, 15].map((t) => (
          <button
            type="button"
            key={t}
            className={Number(tip) === t ? "active" : ""}
            onClick={() => setTip(t)}
          >
            {t}%
          </button>
        ))}
      </div>
      <label>
        Custom tip %
        <input
          type="number"
          min="0"
          value={tip}
          onChange={(e) => setTip(e.target.value)}
        />
      </label>
    </>
  );
}

function PeopleInput({ people, setPeople }) {
  return (
    <label>
      People
      <input
        type="number"
        min="1"
        value={people}
        onChange={(e) => setPeople(e.target.value)}
      />
    </label>
  );
}

function Summary({ tipAmount, total, perPerson }) {
  return (
    <section>
      <p>Tip: {money(tipAmount)}</p>
      <p>Total: {money(total)}</p>
      <p>Per person: {money(perPerson)}</p>
    </section>
  );
}

export default function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(10);
  const [people, setPeople] = useState(1);

  let error = "";
  if (Number(bill) < 0 || Number(tip) < 0)
    error = "Negative values not allowed";
  else if (!Number.isInteger(Number(people)) || Number(people) < 1)
    error = "People must be a whole number, at least 1";

  const tipAmount = error ? 0 : (Number(bill) * Number(tip)) / 100;
  const total = error ? 0 : Number(bill) + tipAmount;
  const perPerson = error ? 0 : total / Number(people);

  function reset() {
    setBill("");
    setTip(10);
    setPeople(1);
  }

  return (
    <main>
      <h1>Tip & Bill Splitter</h1>
      <BillInput bill={bill} setBill={setBill} />
      <TipSelector tip={tip} setTip={setTip} />
      <PeopleInput people={people} setPeople={setPeople} />
      {error && <p role="alert">{error}</p>}
      <Summary tipAmount={tipAmount} total={total} perPerson={perPerson} />
      <button type="button" onClick={reset}>
        Reset
      </button>
      <History bill={bill} tip={tip} people={people} />
    </main>
  );
}
