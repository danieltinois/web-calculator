import React, { useState } from "react";
import Input from "./components/Input/index.jsx";
import { Button } from "react-bootstrap";

const App = () => {
  const [value, setValue] = useState("0");

  const handleAddNumber = (number) => {
    setValue((prev) => (prev === "0" ? number : prev + number));
  };

  const handleClear = () => {
    setValue("0");
  };

  const handleOperator = (op) => {
    setValue((prev) => {
      const lastChar = prev.slice(-1);
      if (["+", "-", "×", "÷"].includes(lastChar)) {
        return prev.slice(0, -1) + op;
      }
      return prev + op;
    });
  };

  const handleEqual = () => {
    try {
      const expression = value.replace(/×/g, "*").replace(/÷/g, "/");
      const result = eval(expression);
      setValue(result.toString());
    } catch (e) {
      setValue("Error");
      console.log("Error", e);
    }
  };

  const handleToggleSign = () => {
    setValue((prev) => (parseFloat(prev) * -1).toString());
  };

  const handlePercent = () => {
    setValue((prev) => (parseFloat(prev) / 100).toString());
  };

  const handleDecimal = () => {
    if (!value.includes(".")) {
      setValue((prev) => prev + ".");
    }
  };

  return (
    <div className="containe d-flex justify-content-center align-items-center vh-100 bg-black">
      <div className="bg-secondary p-5 rounded w-75 h-75">
        <div className="mb-3">
          <Input value={value} />
        </div>

        <div
          className="d-grid gap-3"
          style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
        >
          {/* Linha 1 */}
          <Button
            variant="light"
            className="w-100 py-4 fs-3 rounded"
            onClick={handleClear}
          >
            AC
          </Button>
          <Button
            variant="light"
            className="w-100 py-4 fs-3 rounded"
            onClick={handleToggleSign}
          >
            ±
          </Button>
          <Button
            variant="light"
            className="w-100 py-4 fs-3 rounded"
            onClick={handlePercent}
          >
            %
          </Button>
          <Button
            variant="warning"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleOperator("÷")}
          >
            ÷
          </Button>

          {/* Linha 2 */}
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("7")}
          >
            7
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("8")}
          >
            8
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("9")}
          >
            9
          </Button>
          <Button
            variant="warning"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleOperator("×")}
          >
            ×
          </Button>

          {/* Linha 3 */}
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("4")}
          >
            4
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("5")}
          >
            5
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("6")}
          >
            6
          </Button>
          <Button
            variant="warning"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleOperator("-")}
          >
            -
          </Button>

          {/* Linha 4 */}
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("1")}
          >
            1
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("2")}
          >
            2
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleAddNumber("3")}
          >
            3
          </Button>
          <Button
            variant="warning"
            className="w-100 py-4 fs-3 rounded"
            onClick={() => handleOperator("+")}
          >
            +
          </Button>

          {/* Linha 5 */}
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            style={{ gridColumn: "span 2" }}
            onClick={() => handleAddNumber("0")}
          >
            0
          </Button>
          <Button
            variant="dark"
            className="w-100 py-4 fs-3 rounded"
            onClick={handleDecimal}
          >
            .
          </Button>
          <Button
            variant="warning"
            className="w-100 py-4 fs-3 rounded"
            onClick={handleEqual}
          >
            =
          </Button>
        </div>
      </div>
    </div>
  );
};

export default App;
