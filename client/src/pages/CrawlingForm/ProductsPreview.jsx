// File: src/components/CrawlingForm/ProductsPreview.js
import React, { useState } from "react";
import { Table, Button, Spinner, Alert, Collapse } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

function ProductsPreview({ productsLoading, productsError, crawledProducts, effectiveId, fetchProductsPreview }) {
    const navigate = useNavigate();

    const [expandedIds, setExpandedIds] = useState(new Set()); // những id đang bung
    const [metadataCache, setMetadataCache] = useState({}); // id -> metadata array
    const [loadingMetaIds, setLoadingMetaIds] = useState(new Set());

    const toggleExpand = async (product) => {
        const id = getField(product, ["id", "Id"]);
        if (id == null) return;

        const newSet = new Set(expandedIds);
        if (newSet.has(id)) {
            newSet.delete(id);
            setExpandedIds(newSet);
            return;
        }

        // expand
        newSet.add(id);
        setExpandedIds(newSet);

        // if already have cached metadata, no need fetch
        if (metadataCache[id]) return;

        // try to parse metadata from product object first
        const parsed = parseMetadata(product);
        if (parsed && parsed.length > 0) {
            setMetadataCache(prev => ({ ...prev, [id]: parsed }));
            return;
        }

        // otherwise fetch detail from backend
        try {
            const loadingSet = new Set(loadingMetaIds);
            loadingSet.add(id);
            setLoadingMetaIds(loadingSet);

            const res = await axiosInstance.get(`/api/product-detail/${id}`);
            const payload = res?.data ?? res?.data?.data ?? res;
            const meta = parseMetadata(payload) || [];
            setMetadataCache(prev => ({ ...prev, [id]: meta }));
        } catch (err) {
            console.error("Lỗi fetch product metadata:", err);
            setMetadataCache(prev => ({ ...prev, [id]: [{ key: "error", value: "Không lấy được metadata" }] }));
        } finally {
            const loadingSet2 = new Set(loadingMetaIds);
            loadingSet2.delete(id);
            setLoadingMetaIds(loadingSet2);
        }
    };

    const formatDate = (val) => {
        if (!val) return "—";
        const d = new Date(val);
        return isNaN(d.getTime()) ? String(val) : d.toLocaleString();
    };

    const getField = (obj, keys, fallback = null) => {
        if (!obj) return fallback;
        for (const k of keys) {
            if (obj[k] != null) return obj[k];
        }
        return fallback;
    };

    // parse metadata from various shapes:
    // - already array: [{key, value}, ...]
    // - object map: { color: "red", size: "M" }
    // - string JSON: '{"color":"red"}'
    const parseMetadata = (obj) => {
        if (!obj) return [];
        const candidates = obj.metadata ?? obj.Metadata ?? obj.meta ?? obj.Meta ?? null;
        if (!candidates) return [];

        // if array of {key, value}
        if (Array.isArray(candidates)) {
            return candidates.map(item => {
                // support both {Key,Value} and {key,value}
                const k = item.key ?? item.Key ?? item.name ?? item.Name ?? "";
                const v = item.value ?? item.Value ?? item.val ?? item.Val ?? "";
                return { key: String(k), value: String(v) };
            });
        }

        // if object map
        if (typeof candidates === "object") {
            return Object.keys(candidates).map(k => ({ key: k, value: String(candidates[k]) }));
        }

        // if string -> try parse JSON like "{"k":"v"}"
        if (typeof candidates === "string") {
            try {
                const parsed = JSON.parse(candidates);
                if (Array.isArray(parsed)) {
                    return parsed.map(item => ({ key: item.key ?? item.Key ?? "", value: item.value ?? item.Value ?? "" }));
                }
                if (typeof parsed === "object") {
                    return Object.keys(parsed).map(k => ({ key: k, value: String(parsed[k]) }));
                }
            } catch {
                // not JSON, show raw string as one metadata entry
                return [{ key: "meta", value: candidates }];
            }
        }

        return [];
    };

    return (
        <>
            <hr />
            <div className="mt-4">
                <h5>📦 Dữ liệu đã crawl</h5>
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <div className="text-muted">Hiển thị mẫu sản phẩm và tổng số bản ghi</div>
                    <div>
                        <Button size="sm" variant="outline-primary" className="me-2" onClick={() => fetchProductsPreview(Number(effectiveId))}>
                            Refresh
                        </Button>
                        {effectiveId && (
                            <Button size="sm" variant="info" onClick={() => navigate(`/product-detail/${effectiveId}`)}>
                                Xem toàn bộ sản phẩm
                            </Button>
                        )}
                    </div>
                </div>

                {productsLoading ? (
                    <div className="text-center py-3"><Spinner animation="border" /></div>
                ) : productsError ? (
                    <Alert variant="danger">{productsError}</Alert>
                ) : (
                    <>
                        <div className="mb-2">Tổng: <strong>{crawledProducts.length.toLocaleString()}</strong></div>

                        <Table bordered hover responsive className="table w-100" style={{ fontSize: "0.9rem" }}>
                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>CrawlingId</th>
                                    <th>Url</th>
                                    <th>Tên</th>
                                    <th>Giá</th>
                                    <th>CreatedAt</th>
                                    <th>UpdatedAt</th>
                                    <th>Description</th>
                                    <th>ImageUrl</th>
                                    <th>Meta</th>
                                </tr>
                            </thead>
                            <tbody>
                                {crawledProducts.length > 0 ? (
                                    crawledProducts.map((p, idx) => {
                                        const id = getField(p, ["id", "Id"], idx);
                                        const crawlingIdVal = getField(p, ["crawlingId", "CrawlingId"], "—");
                                        const urlVal = getField(p, ["url", "Url"], "—");
                                        const nameVal = getField(p, ["name", "Name"], "—");
                                        const priceVal = getField(p, ["price", "Price"], "—");
                                        const createdVal = getField(p, ["createdAt", "CreatedAt"], null);
                                        const createdDisplay = createdVal ? formatDate(createdVal) : "—";
                                        const updatedVal = getField(p, ["updatedAt", "UpdatedAt"], null);
                                        const updatedDisplay = updatedVal ? formatDate(updatedVal) : "—";
                                        const descVal = getField(p, ["description", "Description"], "—");
                                        const imgVal = getField(p, ["imageUrl", "ImageUrl"], "—");

                                        const isExpanded = expandedIds.has(id);
                                        const isMetaLoading = loadingMetaIds.has(id);
                                        const meta = metadataCache[id] ?? parseMetadata(p);

                                        return (
                                            <React.Fragment key={id}>
                                                <tr>
                                                    <td>{id}</td>
                                                    <td>{crawlingIdVal}</td>
                                                    <td style={{ maxWidth: 200, overflowWrap: "anywhere" }}>
                                                        {urlVal !== "—" ? <a href={urlVal} target="_blank" rel="noopener noreferrer">Link</a> : "—"}
                                                    </td>
                                                    <td style={{ maxWidth: 250, overflowWrap: "anywhere" }}>{nameVal}</td>
                                                    <td>{priceVal}</td>
                                                    <td>{createdDisplay}</td>
                                                    <td>{updatedDisplay}</td>
                                                    <td style={{ maxWidth: 300, overflowWrap: "anywhere" }}>{descVal}</td>
                                                    <td style={{ maxWidth: 150, overflowWrap: "anywhere" }}>
                                                        {imgVal !== "—" ? <a href={imgVal} target="_blank" rel="noopener noreferrer">Xem ảnh</a> : "—"}
                                                    </td>
                                                    <td>
                                                        <div className="d-flex gap-1">
                                                            <Button size="sm" variant="secondary" onClick={() => toggleExpand(p)}>
                                                                {isExpanded ? "Hide" : "Details"}
                                                            </Button>
                                                            {isMetaLoading && <Spinner animation="border" size="sm" />}
                                                        </div>
                                                    </td>
                                                </tr>

                                                {/* expanded metadata row */}
                                                <tr>
                                                    <td colSpan={10} style={{ padding: 0, borderTop: isExpanded ? "1px solid #dee2e6" : "none" }}>
                                                        <Collapse in={isExpanded}>
                                                            <div style={{ padding: isExpanded ? "12px" : 0, background: "#fafafa" }}>
                                                                {isMetaLoading ? (
                                                                    <div className="py-2"><Spinner animation="border" size="sm" /></div>
                                                                ) : (meta && meta.length > 0) ? (
                                                                    <Table size="sm" bordered>
                                                                        <thead>
                                                                            <tr className="table-light">
                                                                                <th style={{ width: 200 }}>Key</th>
                                                                                <th>Value</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            {meta.map((m, mi) => (
                                                                                <tr key={mi}>
                                                                                    <td style={{ wordBreak: "break-word" }}>{m.key}</td>
                                                                                    <td style={{ wordBreak: "break-word" }}>{m.value}</td>
                                                                                </tr>
                                                                            ))}
                                                                        </tbody>
                                                                    </Table>
                                                                ) : (
                                                                    <div className="text-muted py-2">Không có metadata.</div>
                                                                )}
                                                            </div>
                                                        </Collapse>
                                                    </td>
                                                </tr>
                                            </React.Fragment>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={10} className="text-center text-muted">Chưa có dữ liệu crawl.</td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </>
                )}
            </div>
        </>
    );
}

export default ProductsPreview;
