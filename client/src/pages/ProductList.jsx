import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert, Collapse, Dropdown, DropdownButton, Modal, Form, Image } from "react-bootstrap";
import { useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import * as XLSX from "xlsx";

function ProductList() {
    const { crawlId } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);
    const [rawResponse, setRawResponse] = useState(null);
    const [showRaw, setShowRaw] = useState(false);

    // modal edit
    const [showEdit, setShowEdit] = useState(false);
    const [editProduct, setEditProduct] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await axiosInstance.get(`/api/product-detail/by-crawl/${crawlId}`);
            setProducts(Array.isArray(res.data) ? res.data : []);
            setRawResponse(res.data);
        } catch (err) {
            console.error(err);
            setError("Lỗi khi lấy sản phẩm");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [crawlId]);

    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) return;
        try {
            setDeletingId(id);
            await axiosInstance.delete(`/api/product-detail/${id}`);
            setProducts(prev => prev.filter(p => (p.id ?? p.Id) !== id));
        } catch (err) {
            alert("Xóa thất bại");
        } finally {
            setDeletingId(null);
        }
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setShowEdit(true);
    };

    const handleSaveEdit = async () => {
        if (!editProduct) return;
        try {
            const id = editProduct.id ?? editProduct.Id;
            const res = await axiosInstance.put(`/api/product-detail/${id}`, editProduct);
            setProducts(prev =>
                prev.map(p => (p.id ?? p.Id) === id ? res.data : p)
            );
            setShowEdit(false);
        } catch (err) {
            alert("Cập nhật thất bại");
        }
    };

    const handleExport = (type) => {
        if (!products || products.length === 0) {
            alert("Không có dữ liệu để xuất.");
            return;
        }

        if (type === "json") {
            const blob = new Blob([JSON.stringify(products, null, 2)], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `crawl_${crawlId}.json`;
            a.click();
        } else if (type === "excel") {
            const ws = XLSX.utils.json_to_sheet(products);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Products");
            XLSX.writeFile(wb, `crawl_${crawlId}.xlsx`);
        } else if (type === "mysql") {
            const tableName = "Product";
            const sqlLines = products.map(p => {
                const name = (p.name ?? p.Name ?? "").replace(/'/g, "''");
                const price = String(p.price ?? p.Price ?? 0);
                const url = (p.url ?? p.Url ?? "").replace(/'/g, "''");
                const createdAt = p.createdAt ?? p.CreatedAt ?? new Date().toISOString();
                const updatedAt = p.updatedAt ?? p.UpdatedAt ?? new Date().toISOString();
                const imageUrl = (p.imageUrl ?? p.ImageUrl ?? "").replace(/'/g, "''");
                const description = (p.description ?? p.Description ?? "").replace(/'/g, "''");
                const crawlingId = p.crawlingId ?? p.CrawlingId ?? 0;
                return `INSERT INTO ${tableName} (Id, CrawlingId, Name, Price, Url, CreatedAt, UpdatedAt, ImageUrl, Description) VALUES (${p.id ?? p.Id}, ${crawlingId}, '${name}', '${price}', '${url}', '${createdAt}', '${updatedAt}', '${imageUrl}', '${description}');`;
            });
            const blob = new Blob([sqlLines.join("\n")], { type: "application/sql" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `crawl_${crawlId}.sql`;
            a.click();
        }
    };

    return (
        <div className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3>🛒 Sản phẩm từ Crawl #{crawlId}</h3>
                <div className="d-flex gap-2">
                    <Button size="sm" variant="outline-primary" onClick={fetchProducts}>Reload</Button>
                    <DropdownButton title="Lưu dữ liệu" size="sm" variant="success">
                        <Dropdown.Item onClick={() => handleExport("json")}>JSON</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleExport("excel")}>Excel</Dropdown.Item>
                        <Dropdown.Item onClick={() => handleExport("mysql")}>MySQL (.sql)</Dropdown.Item>
                    </DropdownButton>
                    <Button size="sm" variant="outline-secondary" onClick={() => setShowRaw(s => !s)}>
                        {showRaw ? "Ẩn JSON" : "Hiện JSON"}
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-4"><Spinner animation="border" /><p>Đang tải...</p></div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : (
                <>
                    <Table bordered hover responsive>
                        <thead className="table-dark">
                            <tr>
                                <th>Id</th>
                                <th>CrawlingId</th>
                                <th>Tên</th>
                                <th>Giá</th>
                                <th>Ảnh</th>
                                <th>Link</th>
                                <th>Mô tả</th>
                                <th>Tạo lúc</th>
                                <th>Cập nhật lúc</th>
                                <th>Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length ? products.map((p, i) => {
                                const id = p.id ?? p.Id ?? i;
                                const created = p.createdAt ?? p.CreatedAt ?? null;
                                const updated = p.updatedAt ?? p.UpdatedAt ?? null;
                                const createdDisplay = created ? new Date(created).toLocaleString() : "—";
                                const updatedDisplay = updated ? new Date(updated).toLocaleString() : "—";
                                return (
                                    <tr key={id}>
                                        <td>{id}</td>
                                        <td>{p.crawlingId ?? p.CrawlingId ?? "—"}</td>
                                        <td>{p.name ?? p.Name ?? "—"}</td>
                                        <td>{p.price ?? p.Price ?? "—"}</td>
                                        <td>
                                            {p.imageUrl || p.ImageUrl ? (
                                                <Image src={p.imageUrl ?? p.ImageUrl} alt="Ảnh" width={60} />
                                            ) : "—"}
                                        </td>
                                        <td>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">Xem</a> : "—"}</td>
                                        <td>{p.description ?? p.Description ?? "—"}</td>
                                        <td>{createdDisplay}</td>
                                        <td>{updatedDisplay}</td>
                                        <td className="d-flex gap-2">
                                            <Button size="sm" variant="warning" onClick={() => handleEdit(p)}>Sửa</Button>
                                            <Button size="sm" variant="danger" onClick={() => handleDelete(id)} disabled={deletingId === id}>
                                                {deletingId === id ? "Đang xóa..." : "Xóa"}
                                            </Button>
                                        </td>
                                    </tr>
                                )
                            }) : <tr><td colSpan={10} className="text-center">Không có sản phẩm</td></tr>}
                        </tbody>
                    </Table>
                    <Collapse in={showRaw}><pre>{JSON.stringify(rawResponse, null, 2)}</pre></Collapse>
                </>
            )}

            {/* Modal chỉnh sửa */}
            <Modal show={showEdit} onHide={() => setShowEdit(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Sửa sản phẩm</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {editProduct && (
                        <Form>
                            <Form.Group className="mb-2">
                                <Form.Label>Tên</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={editProduct.name ?? editProduct.Name ?? ""}
                                    onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Giá</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={editProduct.price ?? editProduct.Price ?? ""}
                                    onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Link</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={editProduct.url ?? editProduct.Url ?? ""}
                                    onChange={(e) => setEditProduct({ ...editProduct, url: e.target.value })}
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Mô tả</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={editProduct.description ?? editProduct.Description ?? ""}
                                    onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Ảnh</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={editProduct.imageUrl ?? editProduct.ImageUrl ?? ""}
                                    onChange={(e) => setEditProduct({ ...editProduct, imageUrl: e.target.value })}
                                />
                            </Form.Group>
                        </Form>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEdit(false)}>Đóng</Button>
                    <Button variant="primary" onClick={handleSaveEdit}>Lưu</Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default ProductList;
