// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import CrawlingForm from "./pages/CrawlingForm";
import CrawlingCategoryList from "./pages/CrawlingCategoryList";
import CrawlingListByCategory from "./pages/CrawlingListByCategory";
import DataCategoryList from "./pages/DataCategoryList";
import DataListByCategory from "./pages/DataListByCategory";
import ProductList from "./pages/ProductList";

function App() {
    return (
        <Router>
            <div className="d-flex" style={{ minHeight: "100vh" }}>
                <Sidebar />

                <main className="p-4 flex-grow-1" style={{ marginLeft: "280px" }}>
                    <Routes>
                        {/* Trang chủ hiển thị Crawling Form */}
                        <Route path="/" element={<CrawlingForm />} />

                        {/* Crawling management */}
                        <Route path="/crawling-categories" element={<CrawlingCategoryList />} />
                        <Route path="/crawling-list/:categoryId" element={<CrawlingListByCategory />} />

                        {/* Crawling form: thêm mới hoặc sửa (có param) */}
                        <Route path="/crawling-form" element={<CrawlingForm />} />
                        <Route path="/crawling-form/:crawlingId" element={<CrawlingForm />} />

                        {/* Data management */}
                        <Route path="/data-categories" element={<DataCategoryList />} />
                        <Route path="/data-list/:categoryId" element={<DataListByCategory />} />

                        {/* Product / Crawl result detail */}
                        <Route path="/product-detail/:crawlId" element={<ProductList />} />

                        {/* Fallback: nếu route lạ -> về trang chủ */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
