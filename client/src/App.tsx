import { useState } from "react";

function App() {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ProductCode: code,
          ProductName: name,
        }),
      });
      const data = await res.json();
      setMessage(data.message || "登録しました");
    } catch (err) {
      setMessage("登録に失敗しました");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>商品登録</h2>
      <div>
        <label>コード：</label>
        <input value={code} onChange={(e) => setCode(e.target.value)} />
      </div>
      <div>
        <label>商品名：</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <button onClick={handleSubmit}>登録</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
