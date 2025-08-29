// File: src/components/CrawlingForm/AddCategoryModal.js
import React from "react";
import { Modal, Form, Button } from "react-bootstrap";

function AddCategoryModal({
    show,
    onHide,
    title,
    label,
    value,
    onChange,
    onCreate,
    adding,
}) {
    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group>
                        <Form.Label>{label}</Form.Label>
                        <Form.Control
                            type="text"
                            value={value}
                            onChange={onChange}
                            placeholder="Ví dụ: Điện thoại"
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>Hủy</Button>
                <Button variant="primary" onClick={onCreate} disabled={adding}>
                    {adding ? "Đang tạo..." : "Tạo"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default AddCategoryModal;