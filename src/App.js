// import logo from './logo.svg';
import "./App.css";
import { useState } from "react";
// import "./Tasbeeh.css";
function Tasbeeh() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="tasbeeh">
        <h1 className="heading">Tasbeeh</h1>
        <h1 className="count">{count}</h1>

        <button className="count-btn" onClick={() => setCount(count + 1)}>
          Count
        </button>

        <button className="reset-btn" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
export default Tasbeeh;
