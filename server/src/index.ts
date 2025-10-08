import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.get("/api/message", (_, res) => {
  res.json({ message: "サーバーからのメッセージです 🎉" });
});

app.listen(PORT, () => console.log(`✅ Server running: http://localhost:${PORT}`));
