import { Routes, Route, Link } from "react-router-dom";
import ItemRegister from "./pages/ItemRegister";
import ItemListPage from "./pages/ItemListPage";

export default function App() {
    return (
        <div>
            <h1>商品管理メニュー</h1>
            <nav>
                <ul>
                    <li><Link to="/register">商品登録</Link></li>
                    <li><Link to="/list">商品一覧</Link></li>
                </ul>
            </nav>
            <hr />
            <Routes>
                <Route path="/register" element={<ItemRegister />} />
                <Route path="/list" element={<ItemListPage />} />
                <Route path="*" element={<ItemListPage />} />
            </Routes>
        </div>
    );
}
