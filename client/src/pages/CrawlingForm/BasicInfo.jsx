// File: src/components/CrawlingForm/BasicInfo.js
import React from "react";
import { Form } from "react-bootstrap";

function BasicInfo({ name, setName, nameError, url, setUrl, urlError }) {
    return (
        <>
            {/* Name input (required) */}
            <Form.Group className="mb-3" controlId="formName">
                <Form.Label><strong>🔖 Tên cấu hình (bắt buộc):</strong></Form.Label>
                <Form.Control
                    type="text"
                    value={name}
                    isInvalid={Boolean(nameError)}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Shopee - Bánh mì"
                    autoComplete="off"
                />
                <Form.Control.Feedback type="invalid">
                    {nameError}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                    Tên này giúp bạn phân biệt các cấu hình crawl (bắt buộc).
                </Form.Text>
            </Form.Group>

            {/* URL input */}
            <Form.Group className="mb-2" controlId="crawlUrlGroup">
                <Form.Label><strong>🌐 URL cần crawl:</strong></Form.Label>
                <Form.Control
                    name="crawlUrl"
                    type="text"
                    value={url}
                    isInvalid={Boolean(urlError)}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Nhập URL (bắt đầu bằng http:// hoặc https://)"
                    autoComplete="off"
                />
                <Form.Control.Feedback type="invalid">
                    {urlError}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                    Lưu ý: nhập đầy đủ URL, ví dụ: https://example.com
                </Form.Text>
            </Form.Group>
        </>
    );
}

export default BasicInfo;