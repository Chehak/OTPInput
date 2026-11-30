import "./styles.css";
import { useEffect, useRef, useState } from "react";

export default function App() {
  const OTP_LENGTH = 5;
  const [inputArr, setInputArr] = useState(new Array(OTP_LENGTH).fill(""));
  const inputRef = useRef([]);

  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);

  const handleOnchange = (value, index) => {
    if (isNaN(value)) return;
    const newArr = [...inputArr];
    newArr[index] = value.slice(-1);
    setInputArr(newArr);
    value && inputRef.current[index + 1]?.focus();
  };

  const handleOnKeyDown = (e, index) => {
    if (!e.target.value && e.key == "Backspace") {
      inputRef.current[index - 1]?.focus();
    }
  };

  return (
    <div className="App">
      <h1>OTP Input</h1>
      {inputArr.map((input, index) => {
        return (
          <input
            key={index}
            className="input-box"
            type="text"
            value={inputArr[index]}
            ref={(input) => (inputRef.current[index] = input)}
            onChange={(e) => handleOnchange(e.target.value, index)}
            onKeyDown={(e) => handleOnKeyDown(e, index)}
          />
        );
      })}
    </div>
  );
}
