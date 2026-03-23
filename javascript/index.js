"use client";

import { useState } from "react";

// Utility: safely evaluate math expressions WITHOUT eval
function calculateExpression(expression: string): number {
  const tokens = expression.match(/(\d+\.?\d*|[+\-*/])/g);
  if (!tokens) return 0;

  const numbers: number[] = [];
  const operators: string[] = [];

  const applyOperation = () => {
    const b = numbers.pop()!;
    const a = numbers.pop()!;
    const op = operators.pop();

    switch (op) {
      case "+":
        numbers.push(a + b);
        break;
      case "-":
        numbers.push(a - b);
        break;
      case "*":
        numbers.push(a * b);
        break;
      case "/":
        numbers.push(a / b);
        break;
    }
  };

  const precedence = (op: string) => {
    return op === "+" || op === "-" ? 1 : 2;
  };

  tokens.forEach((token) => {
    if (!isNaN(Number(token))) {
      numbers.push(Number(token));
    } else {
      while (
        operators.length &&
        precedence(operators[operators.length - 1]) >= precedence(token)
      ) {
        applyOperation();
      }
      operators.push(token);
    }
  });

  while (operators.length) {
    applyOperation();
  }

  return numbers[0];
}

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value: string) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      const result = calculateExpression(input);
      setInput(result.toString());
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <input
          type="text"
          value={input}
          readOnly
          className="w-full mb-4 p-3 text-right border rounded-lg text-xl"
        />

        <div className="grid grid-cols-4 gap-3">
          {["7", "8", "9", "/"].map((btn) => (
            <button key={btn} onClick={() => handleClick(btn)} className="btn">
              {btn}
            </button>
          ))}
          {["4", "5", "6", "*"].map((btn) => (
            <button key={btn} onClick={() => handleClick(btn)} className="btn">
              {btn}
            </button>
          ))}
          {["1", "2", "3", "-"].map((btn) => (
            <button key={btn} onClick={() => handleClick(btn)} className="btn">
              {btn}
            </button>
          ))}
          {["0", ".", "=", "+"].map((btn) => (
            <button
              key={btn}
              onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
              className="btn"
            >
              {btn}
            </button>
          ))}

          <button
            onClick={handleClear}
            className="col-span-4 bg-red-500 text-white p-3 rounded-lg"
          >
            Clear
          </button>
        </div>
      </div>

      <style jsx>{`
        .btn {
          background: #f3f4f6;
          padding: 12px;
          border-radius: 8px;
          font-size: 18px;
          transition: 0.2s;
        }
        .btn:hover {
          background: #e5e7eb;
        }
      `}</style>
    </div>
  );
}
