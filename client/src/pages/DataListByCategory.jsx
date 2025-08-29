// src/pages/DataListByCategory.jsx
import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function DataListByCategory() {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await axiosInstance.get(`/categorized-data/by-category/${categoryId}`);
                const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
                setList(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Lỗi khi lấy dữ liệu phân loại:", err);
                setError("Không thể tải dữ liệu đã phân loại.");
                setList([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [categoryId]);

    return (
        <div className="p-4">
            <h3 className="mb-4"> Crawls cho Data Category #{categoryId}</h3>

            {loading ? (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                    <p>Đang tải dữ liệu...</p>
                </div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : (
                <Table bordered hover responsive className="table w-100">
                    <thead className="table-dark">
                        <tr>
                            <th>Tên</th>
                            <th>URL</th>
                            <th>Tổng bản ghi</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.length > 0 ? (
                            list.map((item, idx) => {
                                const id = item.id ?? item.Id ?? item.idValue ?? idx;
                                const name = item.name ?? item.Name ?? item.url ?? "—";
                                const url = item.url ?? item.Url ?? "—";
                                const total = Number(item.totalItems ?? item.TotalItems ?? item.totalData ?? 0);

                                return (
                                    <tr key={id}>
                                        <td style={{ maxWidth: 260, overflowWrap: "anywhere" }}>{name}</td>
                                        <td style={{ maxWidth: 420, overflowWrap: "anywhere" }}>{url}</td>
                                        <td>{total.toLocaleString()}</td>
                                        <td>
                                            <Button
                                                variant="info"
                                                size="sm"
                                                className="me-2"
                                                onClick={() => navigate(`/product-detail/${id}`)}
                                            >
                                                Xem sản phẩm
                                            </Button>
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => navigate(`/crawling-form/${id}`)}
                                            >
                                                Sửa cấu hình
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={4} className="text-center text-muted">
                                    Không có crawl nào thuộc danh mục này.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            )}
        </div>
    );
}

export default DataListByCategory;
