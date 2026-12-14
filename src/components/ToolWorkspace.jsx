"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, ShieldCheck, WandSparkles } from "lucide-react";
import { convertMeasurement, countText, formatJson } from "../lib/tool-utils.mjs";

const fieldClass = "w-full rounded-2xl border border-[#e1e7df] bg-[#fbfcfa] px-4 py-3 text-sm text-[#17211d] outline-none transition placeholder:text-[#a2aca4] focus:border-[#86ab91] focus:ring-4 focus:ring-[#eaf2eb]";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded-full bg-[#235b41] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#174a32] disabled:cursor-not-allowed disabled:opacity-50";

function JsonFormatter() {
  const [input, setInput] = useState('{\n  "hello": "world",\n  "items": [1, 2, 3]\n}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function format() {
    try {
      setOutput(formatJson(input));
      setError("");
    } catch (reason) {
      setOutput("");
      setError(reason instanceof Error ? reason.message : "That JSON could not be parsed.");
    }
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold">Paste your JSON<textarea className={`${fieldClass} mt-2 min-h-52 font-mono text-[13px] leading-6`} value={input} onChange={(event) => setInput(event.target.value)} spellCheck="false" /></label>
      <button className={buttonClass} onClick={format}><WandSparkles size={16} /> Format JSON</button>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {output && <label className="block text-sm font-semibold">Formatted output<textarea className={`${fieldClass} mt-2 min-h-52 font-mono text-[13px] leading-6`} value={output} readOnly /></label>}
    </div>
  );
}

function PasswordGenerator() {
  const [length, setLength] = useState(20);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function generate() {
    const characters = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ${includeNumbers ? "0123456789" : ""}${includeSymbols ? "!@#$%^&*()-_=+[]{}?" : ""}`;
    if (!globalThis.crypto?.getRandomValues) {
      setError("Secure random generation is unavailable in this browser.");
      return;
    }
    const limit = Math.floor(256 / characters.length) * characters.length;
    let result = "";
    while (result.length < length) {
      const bytes = new Uint8Array(Math.max(16, length - result.length));
      globalThis.crypto.getRandomValues(bytes);
      for (const byte of bytes) {
        if (byte < limit) result += characters[byte % characters.length];
        if (result.length === length) break;
      }
    }
    setPassword(result);
    setError("");
  }

  return (
    <div className="space-y-6">
      <label className="block text-sm font-semibold">Password length <span className="float-right rounded-lg bg-[#edf3ec] px-2.5 py-1 text-xs text-[#356447]">{length} characters</span>
        <input type="range" min="8" max="64" value={length} onChange={(event) => setLength(Number(event.target.value))} className="mt-4 w-full accent-[#235b41]" />
      </label>
      <div className="flex flex-wrap gap-5">
        <label className="flex items-center gap-2 text-sm text-[#526158]"><input type="checkbox" checked={includeNumbers} onChange={(event) => setIncludeNumbers(event.target.checked)} className="size-4 accent-[#235b41]" /> Include numbers</label>
        <label className="flex items-center gap-2 text-sm text-[#526158]"><input type="checkbox" checked={includeSymbols} onChange={(event) => setIncludeSymbols(event.target.checked)} className="size-4 accent-[#235b41]" /> Include symbols</label>
      </div>
      <button className={buttonClass} onClick={generate}><RefreshCw size={16} /> Generate password</button>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {password && <div className="rounded-2xl border border-[#e1e7df] bg-[#f7faf6] p-4"><p className="break-all font-mono text-lg tracking-wide">{password}</p><p className="mt-2 text-xs text-[#7b887e]">Generated securely in your browser. It is not stored or sent anywhere.</p></div>}
    </div>
  );
}

function WordCounter() {
  const [text, setText] = useState("");
  const counts = useMemo(() => countText(text), [text]);
  const stats = [["Words", counts.words], ["Characters", counts.characters], ["Sentences", counts.sentences], ["Paragraphs", counts.paragraphs]];
  return (
    <div>
      <label className="block text-sm font-semibold">Your text<textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Start typing or paste your text here..." className={`${fieldClass} mt-2 min-h-56 resize-y leading-6`} /></label>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, count]) => <div key={label} className="rounded-2xl bg-[#f4f7f2] px-4 py-3"><dt className="text-xs text-[#78857b]">{label}</dt><dd className="mt-1 text-xl font-semibold tracking-[-0.04em]">{count}</dd></div>)}
      </dl>
    </div>
  );
}

function ImageResizer() {
  const [source, setSource] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [size, setSize] = useState({ width: "", height: "" });
  const [keepRatio, setKeepRatio] = useState(true);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!source) return;
    return () => URL.revokeObjectURL(source);
  }, [source]);

  function loadImage(event) {
    const file = event.target.files?.[0];
    setReady(false);
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a valid image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      setSource(url);
      setDimensions({ width: image.naturalWidth, height: image.naturalHeight });
      setSize({ width: String(image.naturalWidth), height: String(image.naturalHeight) });
      setReady(true);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError("This image could not be opened.");
    };
    image.src = url;
  }

  function changeWidth(value) {
    const width = Math.max(1, Number(value) || 1);
    setSize({ width: value, height: keepRatio ? String(Math.max(1, Math.round(width * dimensions.height / dimensions.width))) : size.height });
  }

  function changeHeight(value) {
    const height = Math.max(1, Number(value) || 1);
    setSize({ height: value, width: keepRatio ? String(Math.max(1, Math.round(height * dimensions.width / dimensions.height))) : size.width });
  }

  function downloadImage() {
    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Number(size.width));
      canvas.height = Math.max(1, Number(size.height));
      const context = canvas.getContext("2d");
      if (!context) {
        setError("Image resizing is not supported in this browser.");
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) {
          setError("The resized image could not be created.");
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "resized-image.png";
        link.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    };
    image.onerror = () => setError("The selected image could not be resized.");
    image.src = source;
  }

  return (
    <div className="space-y-5">
      <label className="block text-sm font-semibold">Choose an image<input type="file" accept="image/*" onChange={loadImage} className={`${fieldClass} mt-2 file:mr-3 file:rounded-full file:border-0 file:bg-[#eaf2eb] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#356447]`} /></label>
      {ready && <div className="space-y-4">
        <div className="flex max-h-64 justify-center overflow-hidden rounded-2xl bg-[#f4f6f2] p-3"><img src={source} alt="Selected image preview" className="max-h-56 max-w-full object-contain" /></div>
        <p className="text-xs text-[#78857b]">Original: {dimensions.width} × {dimensions.height} px</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">Width (px)<input type="number" min="1" value={size.width} onChange={(event) => changeWidth(event.target.value)} className={`${fieldClass} mt-2`} /></label>
          <label className="text-sm font-semibold">Height (px)<input type="number" min="1" value={size.height} onChange={(event) => changeHeight(event.target.value)} className={`${fieldClass} mt-2`} /></label>
        </div>
        <label className="flex items-center gap-2 text-sm text-[#526158]"><input type="checkbox" checked={keepRatio} onChange={(event) => setKeepRatio(event.target.checked)} className="size-4 accent-[#235b41]" /> Keep aspect ratio</label>
        <button className={buttonClass} onClick={downloadImage}><Download size={16} /> Resize & download PNG</button>
      </div>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-xs text-[#87938a]">Images are processed locally in your browser and never uploaded.</p>
    </div>
  );
}

const unitOptions = {
  Length: ["Meters", "Kilometers", "Miles", "Feet"],
  Weight: ["Grams", "Kilograms", "Pounds", "Ounces"],
  Temperature: ["Celsius", "Fahrenheit", "Kelvin"],
};

function UnitConverter() {
  const [type, setType] = useState("Length");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("Meters");
  const [to, setTo] = useState("Feet");
  const options = unitOptions[type];
  const result = useMemo(() => {
    try {
      return { value: convertMeasurement(value, from, to, type), error: "" };
    } catch (reason) {
      return { value: null, error: reason.message };
    }
  }, [value, from, to, type]);

  function changeType(nextType) {
    setType(nextType);
    setFrom(unitOptions[nextType][0]);
    setTo(unitOptions[nextType][1]);
  }

  return (
    <div className="space-y-5">
      <label className="block text-sm font-semibold">Measurement type<select value={type} onChange={(event) => changeType(event.target.value)} className={`${fieldClass} mt-2`}>{Object.keys(unitOptions).map((item) => <option key={item}>{item}</option>)}</select></label>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <label className="text-sm font-semibold">From<input type="number" value={value} onChange={(event) => setValue(event.target.value)} className={`${fieldClass} mt-2`} /><select value={from} onChange={(event) => setFrom(event.target.value)} className={`${fieldClass} mt-2`}>{options.map((unit) => <option key={unit}>{unit}</option>)}</select></label>
        <span className="hidden pb-3 text-[#7d8a80] sm:block">to</span>
        <label className="text-sm font-semibold">To<input value={result.value === null ? "" : Number(result.value.toFixed(6))} readOnly className={`${fieldClass} mt-2`} /><select value={to} onChange={(event) => setTo(event.target.value)} className={`${fieldClass} mt-2`}>{options.map((unit) => <option key={unit}>{unit}</option>)}</select></label>
      </div>
      {result.error && <p role="alert" className="text-sm text-red-700">{result.error}</p>}
      {result.value !== null && <p aria-live="polite" className="rounded-xl bg-[#f4f7f2] px-4 py-3 text-sm text-[#526158]">{value || "0"} {from} = <strong className="text-[#235b41]">{Number(result.value.toFixed(6))} {to}</strong></p>}
    </div>
  );
}

export default function ToolWorkspace({ slug }) {
  const workspace = {
    "json-formatter": <JsonFormatter />,
    "password-generator": <PasswordGenerator />,
    "word-counter": <WordCounter />,
    "image-resizer": <ImageResizer />,
    "unit-converter": <UnitConverter />,
  }[slug];
  return workspace || null;
}
