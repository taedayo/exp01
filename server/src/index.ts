import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

// 型定義がないため @ts-ignore で回避
// @ts-ignore
import sql from "mssql/msnodesqlv8";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// SQL Server 接続設定
const config: any = {
  server: "localhost\\SQLEXPRESS", // 自分のインスタンス名に変更
  database: "ProductDb",
  options: {
    trustedConnection: true
  },
  driver: "msnodesqlv8"
};

// 接続関数
const getPool = async () => {
  return await sql.connect(config);
};

// 商品登録 API
app.post("/api/products", async (req, res) => {
  const { ProductCode, ProductName } = req.body;

  try {
    const pool = await getPool();
    await pool
      .request()
      .input("ProductCode", ProductCode)
      .input("ProductName", ProductName)
      .query(`
        INSERT INTO Products (ProductCode, ProductName)
        VALUES (@ProductCode, @ProductName)
      `);

    res.json({ message: "✅ 登録成功" });
  } catch (err) {
    console.error("登録エラー:", err);
    res.status(500).json({ error: "登録に失敗しました" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
