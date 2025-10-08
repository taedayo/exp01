import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    const res = await fetch("/api/message");
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Vite + React + Express + TypeScript</h1>
      <button onClick={fetchMessage}>サーバーからメッセージ取得</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
