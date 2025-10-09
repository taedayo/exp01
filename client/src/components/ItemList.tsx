import { useEffect, useState } from "react";

type Item = { itemCd: string; itemName: string };

export default function ItemList() {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:3000/api/items")
            .then(res => res.json())
            .then(data => {
                // 配列かどうか確認してセット
                if (Array.isArray(data)) {
                    setItems(data);
                } else {
                    setItems([]);
                }
            })
            .catch(err => {
                console.error(err);
                setItems([]);
            })
            .finally(() => setLoading(false));
    }, []);

    return (
        <table border={1} cellPadding={5}>
            <thead>
                <tr>
                    <th>商品コード</th>
                    <th>商品名</th>
                </tr>
            </thead>
            <tbody>
                {items.map(item => (
                    <tr key={item.itemCd}>
                        <td>{item.itemCd}</td>
                        <td>{item.itemName}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
