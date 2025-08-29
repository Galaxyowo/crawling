import React, { useEffect, useState } from "react";
import { Button, Table, Spinner, Alert, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

function DataCategoryList() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);
    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [nameInput, setNameInput] = useState("");
    const [saving, setSaving] = useState(false);

    const fetchCategories = async () => {
        try {
            const res = await axiosInstance.get("/data-categories");
            setCategories(res.data);
        } catch (err) {
            console.error("Lỗi khi gọi API:", err);
            setError("Không thể tải danh sách loại dữ liệu.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa loại dữ liệu này không?")) {
            return;
        }
        try {
            setDeletingId(id);
            await axiosInstance.delete(`/data-categories/${id}`);
            setCategories(categories.filter(cat => cat.id !== id));
        } catch (err) {
            console.error("Lỗi khi xóa:", err);
            alert("Xóa thất bại. Vui lòng thử lại.");
        } finally {
            setDeletingId(null);
        }
    };

    const handleSave = async () => {
        if (!nameInput.trim()) {
            alert("Tên không được để trống.");
            return;
        }
        try {
            setSaving(true);

            if (editingId) {
                await axiosInstance.put(`/data-categories/${editingId}`, {
                    name: nameInput
                });
                setCategories(categories.map(c =>
                    c.id === editingId ? { ...c, name: nameInput } : c
                ));
            } else {
                const res = await axiosInstance.post("/data-categories", {
                    name: nameInput
                });
                setCategories([...categories, res.data]);
            }

            setShowModal(false);
            setEditingId(null);
            setNameInput("");
        } catch (err) {
            console.error("Lỗi khi lưu:", err);
            alert("Lưu thất bại.");
        } finally {
            setSaving(false);
        }
    };

    const openCreateModal = () => {
        setEditingId(null);
        setNameInput("");
        setShowModal(true);
    };

    const openEditModal = (cat) => {
        setEditingId(cat.id);
        setNameInput(cat.name);
        setShowModal(true);
    };

    return (
        <div className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📂 Data Categories</h3>
                <Button variant="success" onClick={openCreateModal}>
                    ➕ Thêm loại dữ liệu
                </Button>
            </div>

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
                            <th>Tên loại</th>
                            <th>Số trang dữ liệu</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan={3} className="text-center text-muted">
                                    Không có loại dữ liệu nào.
                                </td>
                            </tr>
                        )}
                        {categories.map((cat, idx) => (
                            <tr key={cat.id || idx}>
                                <td>{cat.name}</td>
                                <td>{cat.totalPages ?? 0}</td>
                                <td>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => openEditModal(cat)}
                                    >
                                        Sửa
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => handleDelete(cat.id)}
                                        disabled={deletingId === cat.id || (cat.totalPages ?? 0) > 0}
                                    >
                                        {deletingId === cat.id ? "Đang xóa..." : "Xóa"}
                                    </Button>
                                    <Button
                                        variant="info"
                                        size="sm"
                                        onClick={() => navigate(`/data-list/${cat.id}`)}
                                    >
                                        Chi tiết
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}

            {/* Modal thêm/sửa */}
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingId ? "Sửa loại dữ liệu" : "Thêm loại dữ liệu"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên loại dữ liệu</Form.Label>
                            <Form.Control
                                type="text"
                                value={nameInput}
                                onChange={(e) => setNameInput(e.target.value)}
                                placeholder="Nhập tên loại dữ liệu"
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Hủy
                    </Button>
                    <Button variant="primary" onClick={handleSave} disabled={saving}>
                        {saving ? "Đang lưu..." : "Lưu"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default DataCategoryList;
