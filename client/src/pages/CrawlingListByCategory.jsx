// src/pages/CrawlingListByCategory.jsx
import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function CrawlingListByCategory() {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [crawlings, setCrawlings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCrawlings = async () => {
            try {
                setLoading(true);
                const res = await axiosInstance.get(`/crawls/by-category/${categoryId}`);
                // normalize data shape
                const data = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
                console.log("[CrawlingListByCategory] API response:", res.data);
                setCrawlings(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Lỗi khi gọi API:", err);
                setError("Không thể tải danh sách cấu hình crawl.");
                setCrawlings([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCrawlings();
    }, [categoryId]);

    return (
        <div className="p-4">
            <h3>Danh sách Crawl trong danh mục #{categoryId}</h3>

            {loading ? (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                    <p>Đang tải dữ liệu...</p>
                </div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : (
                <Table className="table w-100 table-bordered mt-3">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>URL</th>
                            <th>Created At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {crawlings.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center text-muted">
                                    Không có cấu hình crawl nào.
                                </td>
                            </tr>
                        )}

                        {crawlings.map((c, i) => {
                            // robust name/url parsing (backend may use different casing)
                            const name = c.name ?? c.Name ?? c.NameValue ?? null;
                            const url = c.url ?? c.Url ?? c.link ?? "";
                            const createdAtRaw = c.createdAt ?? c.CreatedAt ?? c.created_at ?? c.created ?? null;

                            const createdAtDisplay = createdAtRaw
                                ? (() => {
                                    const d = new Date(createdAtRaw);
                                    return isNaN(d.getTime()) ? String(createdAtRaw) : d.toLocaleString();
                                })()
                                : "—";

                            return (
                                <tr key={c.id ?? c.Id ?? i}>
                                    <td>{name ?? url}</td>
                                    <td style={{ maxWidth: 420, overflowWrap: "anywhere" }}>{url || "—"}</td>
                                    <td>{createdAtDisplay}</td>
                                    <td>
                                        <Button
                                            size="sm"
                                            variant="info"
                                            onClick={() => navigate(`/crawling-form/${c.id ?? c.Id}`)}
                                        >
                                            Chi tiết
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            )}

            <div className="text-end mt-3">
                <Button
                    variant="success"
                    onClick={() => navigate(`/crawling-form?categoryId=${categoryId}`)}
                >
                    ➕ Thêm Crawl mới
                </Button>
            </div>
        </div>
    );
}

export default CrawlingListByCategory;
