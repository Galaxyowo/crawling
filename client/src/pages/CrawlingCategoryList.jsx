import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function CrawlingCategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [creating, setCreating] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editCategory, setEditCategory] = useState(null);
    const [editName, setEditName] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);

    const navigate = useNavigate();
    const API_BASE = "/api/CrawlingCategories";

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const res = await axiosInstance.get(API_BASE);
            const data = Array.isArray(res.data) ? res.data : res.data.data ?? res.data;
            if (!Array.isArray(data)) throw new Error("Dữ liệu trả về không phải mảng.");
            setCategories(data);
            setError("");
        } catch (err) {
            console.error("Lỗi khi gọi API:", err);
            setError("Không thể tải danh mục crawl");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const cat = categories.find(c => c.id === id || c._id === id);
        if (cat && cat.totalCrawls && cat.totalCrawls > 0) {
            alert("Không thể xóa vì danh mục này đang có crawl.");
            return;
        }

        if (!window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) return;
        try {
            await axiosInstance.delete(`${API_BASE}/${id}`);
            setCategories((prev) => prev.filter((cat) => cat.id !== id && cat._id !== id));
        } catch (err) {
            console.error("Lỗi khi xóa:", err);
            alert("Lỗi khi xóa danh mục.");
        }
    };

    const handleCreateCategory = async () => {
        if (!newCategoryName.trim()) {
            alert("Tên danh mục không được để trống.");
            return;
        }
        try {
            setCreating(true);
            const res = await axiosInstance.post(API_BASE, { name: newCategoryName.trim() });
            const created = res.data?.data ?? res.data;
            if (!created) {
                await fetchCategories();
            } else {
                setCategories((prev) => [...prev, created]);
            }
            setNewCategoryName("");
            setShowCreateModal(false);
        } catch (err) {
            console.error("Lỗi khi tạo danh mục:", err);
            alert("Không thể tạo danh mục mới.");
        } finally {
            setCreating(false);
        }
    };

    const handleOpenEdit = (cat) => {
        setEditCategory(cat);
        setEditName(cat.name ?? "");
        setShowEditModal(true);
    };

    const handleSaveEdit = async () => {
        if (!editName.trim()) {
            alert("Tên không được trống");
            return;
        }
        try {
            setSavingEdit(true);
            const id = editCategory.id ?? editCategory._id;
            await axiosInstance.put(`${API_BASE}/${id}`, { name: editName.trim() });
            setCategories(prev => prev.map(c =>
                (c.id === id || c._id === id) ? { ...c, name: editName.trim() } : c
            ));
            setShowEditModal(false);
        } catch (err) {
            console.error("Lỗi khi sửa:", err);
            alert("Không thể cập nhật tên.");
        } finally {
            setSavingEdit(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Danh sách danh mục crawl</h3>

            <Button variant="success" className="mb-3" onClick={() => setShowCreateModal(true)}>
                + Tạo danh mục mới
            </Button>

            {loading && (
                <div className="text-center">
                    <Spinner animation="border" />
                </div>
            )}

            {error && <Alert variant="danger">{error}</Alert>}

            {!loading && !error && Array.isArray(categories) && (
                <Table className="table table-bordered table-striped mt-3">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Tên danh mục</th>
                            <th>Số crawl</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat, idx) => (
                            <tr key={cat.id ?? cat._id ?? idx}>
                                <td>{idx + 1}</td>
                                <td>{cat.name}</td>
                                <td>{cat.totalCrawls ?? 0}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => navigate(`/crawling-list/${cat.id ?? cat._id}`)}
                                    >
                                        Chi tiết
                                    </Button>

                                    <Button
                                        variant="info"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => handleOpenEdit(cat)}
                                    >
                                        Sửa
                                    </Button>

                                    <Button
                                        variant="danger"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => handleDelete(cat.id ?? cat._id)}
                                    >
                                        Xóa
                                    </Button>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            {/* Modal tạo */}
            <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Tạo danh mục crawl mới</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId="formCategoryName">
                            <Form.Label>Tên danh mục</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nhập tên danh mục"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                disabled={creating}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowCreateModal(false)} disabled={creating}>
                        Hủy
                    </Button>
                    <Button variant="primary" onClick={handleCreateCategory} disabled={creating}>
                        {creating ? "Đang tạo..." : "Tạo"}
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Modal sửa */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Sửa danh mục</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId="formEditCategoryName">
                            <Form.Label>Tên danh mục</Form.Label>
                            <Form.Control
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                disabled={savingEdit}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEditModal(false)} disabled={savingEdit}>
                        Hủy
                    </Button>
                    <Button variant="primary" onClick={handleSaveEdit} disabled={savingEdit}>
                        {savingEdit ? "Đang lưu..." : "Lưu"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default CrawlingCategoryList;
