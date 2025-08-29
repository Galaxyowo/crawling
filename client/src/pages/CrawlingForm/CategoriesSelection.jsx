// File: src/components/CrawlingForm/CategoriesSelection.js
import React from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

function CategoriesSelection({
    crawlCategories,
    selectedCategoryId,
    setSelectedCategoryId,
    setShowAddCrawlCat,
    dataCategories,
    selectedDataCategoryId,
    setSelectedDataCategoryId,
    setShowAddDataCat,
}) {
    return (
        <Row className="g-3">
            <Col md={6}>
                {/* Crawl Category select + add */}
                <Form.Group className="mb-3" controlId="formCrawlCategorySelect">
                    <Form.Label><strong>📂 Danh mục Crawl:</strong></Form.Label>
                    <div className="d-flex">
                        <Form.Select
                            value={selectedCategoryId ?? ""}
                            onChange={(e) => {
                                const val = e.target.value;
                                setSelectedCategoryId(val === "" ? null : val);
                            }}
                        >
                            <option value="">-- Không chọn --</option>
                            {crawlCategories.map((cat) => (
                                <option key={cat.id ?? cat.Id} value={String(cat.id ?? cat.Id)}>
                                    {cat.name ?? cat.Name}
                                </option>
                            ))}
                        </Form.Select>
                        <Button
                            variant="outline-success"
                            size="sm"
                            className="ms-2"
                            onClick={() => setShowAddCrawlCat(true)}
                        >
                            ➕
                        </Button>
                    </div>
                    <Form.Text className="text-muted">
                        (Tùy chọn) Chọn danh mục để nhóm cấu hình crawl.
                    </Form.Text>
                </Form.Group>
            </Col>

            <Col md={6}>
                {/* Data Category select + add */}
                <Form.Group className="mb-3" controlId="formDataCategorySelect">
                    <Form.Label><strong>🗂️ Danh mục Dữ liệu (nơi lưu kết quả):</strong></Form.Label>
                    <div className="d-flex">
                        <Form.Select
                            value={selectedDataCategoryId ?? ""}
                            onChange={(e) => {
                                const val = e.target.value;
                                setSelectedDataCategoryId(val === "" ? null : val);
                            }}
                        >
                            <option value="">-- Không chọn --</option>
                            {dataCategories.map((cat) => (
                                <option key={cat.id ?? cat.Id} value={String(cat.id ?? cat.Id)}>
                                    {cat.name ?? cat.Name}
                                </option>
                            ))}
                        </Form.Select>
                        <Button
                            variant="outline-success"
                            size="sm"
                            className="ms-2"
                            onClick={() => setShowAddDataCat(true)}
                        >
                            ➕
                        </Button>
                    </div>
                    <Form.Text className="text-muted">
                        (Tùy chọn) Chọn nơi bạn muốn lưu dữ liệu sau khi crawl.
                    </Form.Text>
                </Form.Group>
            </Col>
        </Row>
    );
}

export default CategoriesSelection;
