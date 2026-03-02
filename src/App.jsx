import { useState } from 'react';
import './App.css';

function App() {
  const [pin, setPin] = useState('1234567890');
  const [input, setInput] = useState('');
  const [display, setDisplay] = useState('INPUT CODE');
  const [mode, setMode] = useState('normal');
  const [changeStep, setChangeStep] = useState(null);

  const fullName = 'BRIAN NOEL M. MENDOZA';
  const subjectCode = 'CPEITEL3';

  const handleDigit = (digit) => {
    setInput((prev) => prev + digit);
    setDisplay(input + digit);
  };

  const handleEnter = () => {
    if (mode === 'normal') {
      if (input === pin) {
        setDisplay('OPEN');
      } else {
        setDisplay('LOCKED');
      }
    } else if (mode === 'changePin') {
      if (changeStep === 'verify') {
        if (input === pin) {
          setDisplay('ENTER NEW CODE');
          setChangeStep('new');
          setInput('');
        } else {
          setDisplay('INVALID CODE');
          setInput('');
        }
      } else if (changeStep === 'new') {
        if (input.length >= 8) {
          setPin(input);
          setDisplay('CHANGE CODE SUCCESSFUL');
          setMode('normal');
          setChangeStep(null);
          setInput('');
        } else {
          setDisplay('CODE SHOULD BE 8 DIGITS');
          setInput('');
        }
      }
    }
  };

  const handleReset = () => {
    setInput('');
    setDisplay('INPUT CODE');
    setMode('normal');
    setChangeStep(null);
  };

  const handlePinChange = () => {
    setMode('changePin');
    setChangeStep('verify');
    setDisplay('ENTER CURRENT CODE');
    setInput('');
  };

  const handleName = () => {
    setDisplay(fullName);
    setInput('');
  };

  const handleSubj = () => {
    setDisplay(subjectCode);
    setInput('');
  };

  const buttons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    'RESET', '0', 'ENTER',
    'PIN', 'NAME', 'SUBJ'
  ];

  return (
    <div className="app">
      <div className="locker-container">
        <div className="display">{display}</div>
        <div className="keypad">
          {buttons.map((btn, index) => (
            <button
              key={index}
              className={
                btn === 'ENTER' ? 'btn-enter' :
                btn === 'RESET' ? 'btn-reset' :
                btn === 'PIN' ? 'btn-pin' : ''
              }
              onClick={() => {
                if (btn >= '0' && btn <= '9') handleDigit(btn);
                else if (btn === 'ENTER') handleEnter();
                else if (btn === 'RESET') handleReset();
                else if (btn === 'PIN') handlePinChange();
                else if (btn === 'NAME') handleName();
                else if (btn === 'SUBJ') handleSubj();
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;