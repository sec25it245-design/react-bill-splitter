import { useState } from "react";

const money = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR" });

function NumberInput({ label, value, onChange }) {
  return (
    <label>
      {label}
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

const BillInput = (props) => <NumberInput label="Bill amount (₹)" {...props} />;
const PeopleInput = (props) => <NumberInput label="People" {...props} />;

function TipSelector({ value, onChange }) {
  return (
    <div>
      {[5, 10, 15].map((t) => (
        <button
          key={t}
          aria-pressed={Number(value) === t}
          onClick={() => onChange(t)}
        >
          {t}%
        </button>
      ))}
      <NumberInput label="Custom tip %" value={value} onChange={onChange} />
    </div>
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
  if (Number(bill) < 0 || Number(tip) < 0) error = "Negative amount kudaadhu";
  else if (!Number.isInteger(Number(people)) || Number(people) < 1)
    error = "People 1 or more (whole number) irukkanum";

  const tipAmount = error ? 0 : (Number(bill) * Number(tip)) / 100;
  const total = error ? 0 : Number(bill) + tipAmount;
  const perPerson = error ? 0 : total / Number(people);

  const reset = () => {
    setBill("");
    setTip(10);
    setPeople(1);
  };

  return (
    <main>
      <h1>Tip & Bill Splitter</h1>
      <BillInput value={bill} onChange={setBill} />
      <TipSelector value={tip} onChange={setTip} />
      <PeopleInput value={people} onChange={setPeople} />
      {error && <p role="alert">{error}</p>}
      <Summary tipAmount={tipAmount} total={total} perPerson={perPerson} />
      <button onClick={reset}>Reset</button>
    </main>
  );
}
