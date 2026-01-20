import { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [length, setLength] = useState(10);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyToClipboard = () => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  const getStrength = () => {
    if (length < 8) return "Weak";
    if (length < 14) return "Medium";
    return "Strong";
  };

  const strengthColor = {
    Weak: "text-red-400",
    Medium: "text-yellow-400",
    Strong: "text-green-400",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-gray-900 to-black">
      <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-lg rounded-xl p-6 shadow-2xl">
        <h1 className="text-2xl font-bold text-center text-white mb-4">
          🔐 Password Generator
        </h1>

        {/* Password Box */}
        <div className="flex rounded-lg overflow-hidden mb-3">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="w-full px-3 py-2 outline-none bg-gray-900 text-green-400 font-mono tracking-wide caret-green-400 selection:bg-green-700"
          />
          <button
            onClick={copyToClipboard}
            className="bg-blue-600 hover:bg-blue-700 transition px-4 text-white"
          >
            Copy
          </button>
        </div>

        {copied && (
          <p className="text-green-400 text-sm text-center mb-2">
            ✔ Password copied!
          </p>
        )}

        {/* Strength */}
        <p className={`text-sm mb-3 ${strengthColor[getStrength()]}`}>
          Strength: {getStrength()}
        </p>

        {/* Controls */}
        <div className="space-y-3 text-sm text-gray-200">
          <div className="flex items-center justify-between">
            <label>Password Length</label>
            <span className="font-semibold">{length}</span>
          </div>

          <input
            type="range"
            min={6}
            max={40}
            value={length}
            className="w-full cursor-pointer accent-blue-500"
            onChange={(e) => setLength(Number(e.target.value))}
          />

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            <label>Include Numbers</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
            />
            <label>Include Special Characters</label>
          </div>
        </div>

        <button
          onClick={passwordGenerator}
          className="w-full mt-5 bg-green-600 hover:bg-green-700 transition py-2 rounded-lg text-white font-semibold"
        >
          Generate New Password
        </button>
      </div>
    </div>
  );
};

export default App;