import { useState } from "react";

export default function ItemForm() {
    const [itemCd, setItemCd] = useState("");
    const [itemName, setItemName] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!itemCd || !itemName) return;

        try {
            const res = await fetch("http://localhost:3000/api/items", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ itemCd, itemName }),
            });
            const data = await res.json();
            if (res.ok) {
                alert("登録成功");
                setItemCd("");
                setItemName("");
            } else {
                alert("登録失敗: " + data.error);
            }
        } catch (err) {
            alert("登録中にエラーが発生しました");
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>商品コード: </label>
                <input
                    type="text"
                    value={itemCd}
                    onChange={(e) => setItemCd(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>商品名: </label>
                <input
                    type="text"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    required
                />
            </div>
            <button type="submit">登録</button>
        </form>
    );
}
