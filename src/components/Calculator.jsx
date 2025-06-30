import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [prevNumber, setPrevNumber] = useState('');
  const [operator, setOperator] = useState('');
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleNumber = (num) => {
    if (display === '0' || shouldResetDisplay) {
      setDisplay(num);
      setShouldResetDisplay(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op) => {
    if (prevNumber && operator && !shouldResetDisplay) {
      calculate();
    }
    setPrevNumber(display);
    setOperator(op);
    setShouldResetDisplay(true);
  };

  const calculate = () => {
    const prev = parseFloat(prevNumber);
    const current = parseFloat(display);
    let result = 0;

    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        result = prev / current;
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setPrevNumber('');
    setOperator('');
  };

  const handleEqual = () => {
    if (prevNumber && operator) {
      calculate();
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevNumber('');
    setOperator('');
    setShouldResetDisplay(false);
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handlePlusMinus = () => {
    setDisplay((parseFloat(display) * -1).toString());
  };

  const handlePercent = () => {
    setDisplay((parseFloat(display) / 100).toString());
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="current">{display}</div>
      </div>
      <div className="buttons grid-layout">
        <button className="function" onClick={handleClear}>C</button>
        <button className="function" onClick={handlePlusMinus}>±</button>
        <button className="function" onClick={handlePercent}>%</button>
        <button className="operator" onClick={() => handleOperator('÷')}>÷</button>

        <button onClick={() => handleNumber('7')}>7</button>
        <button onClick={() => handleNumber('8')}>8</button>
        <button onClick={() => handleNumber('9')}>9</button>
        <button className="operator" onClick={() => handleOperator('×')}>×</button>

        <button onClick={() => handleNumber('4')}>4</button>
        <button onClick={() => handleNumber('5')}>5</button>
        <button onClick={() => handleNumber('6')}>6</button>
        <button className="operator" onClick={() => handleOperator('-')}>-</button>

        <button onClick={() => handleNumber('1')}>1</button>
        <button onClick={() => handleNumber('2')}>2</button>
        <button onClick={() => handleNumber('3')}>3</button>
        <button className="operator" onClick={() => handleOperator('+')}>+</button>

        <button className="zero" onClick={() => handleNumber('0')}>0</button>
        <button onClick={handleDecimal}>.</button>
        <button className="equals" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
};

export default Calculator;