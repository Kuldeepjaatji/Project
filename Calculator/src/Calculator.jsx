import React, { useState } from "react";
import "./index.css";

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
    } else if (value === "=") {
      try {
        const evalResult = eval(expression.replace(/×/g, "*").replace(/÷/g, "/"));
        setResult(evalResult);
      } catch {
        setResult("Error");
      }
    } else if (value === "%") {
      try {
        const evalResult = eval(
          expression.replace(/×/g, "*").replace(/÷/g, "/") + "/100"
        );
        setResult(evalResult);
      } catch {
        setResult("Error");
      }
    } else {
      setExpression((prev) => prev + value);
    }
  };

  const handleBackspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const buttons = [
    "C", "÷", "×", "←",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", "%"
  ];

  return (
    <div className="calculator">
      <div className="display">
        <div className="expression">{expression || "0"}</div>
        <div className="result">{result !== "" && `= ${result}`}</div>
      </div>
      <div className="buttons">
        {buttons.map((btn, index) => {
          if (btn === "")
            return <div key={index} className="btn empty" />;
          if (btn === "←")
            return (
              <button
                key={index}
                className="btn operator"
                onClick={handleBackspace}
              >
                {btn}
              </button>
            );

          return (
            <button
              key={index}
              className={`btn ${/[0-9.]/.test(btn) ? "number" : "operator"}`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calculator;
