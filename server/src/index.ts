import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import sql from "mssql";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// SQL Server 接続設定
const config = {
    user: 'taeda',
    password: "r00t",
    server: "localhost\\SQLEXPRESS",  // またはサーバー名
    database: 'testdb01',
    options: {
      encrypt: false, // ローカルならfalse
      trustServerCertificate: true, // 自己署名証明書を許可
    },
};

// 商品一覧取得
app.get("/api/items", async (req, res) => {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().query("SELECT * FROM dbo.item ORDER BY itemCd");
        // 配列だけ返す
        res.json(result.recordset);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

// 商品登録
app.post("/api/items", async (req, res) => {
    const { itemCd, itemName } = req.body;
    try {
        const pool = await sql.connect(config);
        await pool.request()
            .input("itemCd", sql.NVarChar(20), itemCd)
            .input("itemName", sql.NVarChar(100), itemName)
            .query("INSERT INTO dbo.item (itemCd, itemName) VALUES (@itemCd, @itemName)");
        res.json({ message: "登録成功" });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));
