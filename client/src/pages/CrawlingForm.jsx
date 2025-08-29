// File: src/components/CrawlingForm.js
import React from "react";
import { Container, Card, Button, Spinner } from "react-bootstrap";
import "../CSS/CrawlingForm.css";
import BasicInfo from "./CrawlingForm/BasicInfo";
import CategoriesSelection from "./CrawlingForm/CategoriesSelection";
import ClassNamesTable from "./CrawlingForm/ClassNamesTable";
import RunSettings from "./CrawlingForm/RunSettings";
import ProductsPreview from "./CrawlingForm/ProductsPreview";
import AddCategoryModal from "./CrawlingForm/AddCategoryModal";
import { useCrawlingFormState } from "./CrawlingForm/useCrawlingFormState";
import { useCrawlingFormApi } from "./CrawlingForm/useCrawlingFormApi";
import { useCrawlingFormValidation } from "./CrawlingForm/useCrawlingFormValidation";

function CrawlingForm() {
    const {
        effectiveId,
        setEffectiveId,
        name,
        setName,
        nameError,
        setNameError,
        url,
        setUrl,
        urlError,
        setUrlError,
        classNames,
        setClassNames,
        selectedClassIds,
        setSelectedClassIds,
        loading,
        setLoading,
        running,
        setRunning,
        saving,
        setSaving,
        crawlCategories,
        setCrawlCategories,
        dataCategories,
        setDataCategories,
        selectedCategoryId,
        setSelectedCategoryId,
        selectedDataCategoryId,
        setSelectedDataCategoryId,
        showAddCrawlCat,
        setShowAddCrawlCat,
        newCrawlCatName,
        setNewCrawlCatName,
        addingCrawlCat,
        setAddingCrawlCat,
        showAddDataCat,
        setShowAddDataCat,
        newDataCatName,
        setNewDataCatName,
        addingDataCat,
        setAddingDataCat,
        crawledProducts,
        setCrawledProducts,
        productsLoading,
        setProductsLoading,
        productsError,
        setProductsError,
        scheduleType,
        setScheduleType,
        scheduledAt,
        setScheduledAt,
        intervalMinutes,
        setIntervalMinutes,
        enableLoadMore,
        setEnableLoadMore,
        loadMoreSelector,
        setLoadMoreSelector,
        loadMoreTimes,
        setLoadMoreTimes,
        loadMoreDelayMs,
        setLoadMoreDelayMs,
        enableAntiBot,
        setEnableAntiBot,
        userAgentOverride,
        setUserAgentOverride,
        useHeadless,
        setUseHeadless,
        navigate,
    } = useCrawlingFormState();

    const { isValidAbsoluteUrl, isFormValidForSave, isFormValidForRun } = useCrawlingFormValidation({
        name,
        setNameError,
        url,
        setUrlError,
        classNames,
        selectedClassIds,
        effectiveId,
        scheduleType,
        scheduledAt,
        intervalMinutes,
    });

    const {
        fetchProductsPreview,
        saveCrawl,
        handleRun,
        handleCreateCrawlCategory,
        handleCreateDataCategory,
        deleteCrawl,
    } = useCrawlingFormApi({
        effectiveId,
        setEffectiveId,
        setName,
        setUrl,
        setSelectedCategoryId,
        setSelectedDataCategoryId,
        setClassNames,
        setSelectedClassIds,
        setScheduleType,
        setScheduledAt,
        setIntervalMinutes,
        setEnableLoadMore,
        setLoadMoreSelector,
        setLoadMoreTimes,
        setLoadMoreDelayMs,
        setEnableAntiBot,
        setUserAgentOverride,
        setUseHeadless,
        setCrawlCategories,
        setDataCategories,
        setCrawledProducts,
        setProductsLoading,
        setProductsError,
        setLoading,
        setSaving,
        setRunning,
        setAddingCrawlCat,
        setAddingDataCat,
        setShowAddCrawlCat,
        setShowAddDataCat,
        setNewCrawlCatName,
        setNewDataCatName,
        navigate,
    });

    const handleCheckboxChange = (id) => {
        setSelectedClassIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const handleAddClassName = () => {
        setClassNames((prev) => [
            ...prev,
            { id: Date.now() + Math.random(), label: "", classname: "" },
        ]);
    };

    const handleRemoveClassName = (id) => {
        setClassNames((prev) => prev.filter((c) => c.id !== id));
        setSelectedClassIds((prev) => prev.filter((cid) => cid !== id));
    };

    const handleClassNameChange = (id, field, value) => {
        setClassNames((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
    };

    const handleDelete = async () => {
        if (!effectiveId) {
            alert("Không có ID crawl để xóa.");
            return;
        }

        if (!confirm("Bạn có chắc muốn xóa cấu hình crawl này?")) {
            return;
        }

        try {
            console.log("Gửi yêu cầu xóa crawl, id =", effectiveId);
            await deleteCrawl(effectiveId);
            console.log("Xóa crawl hoàn tất:", effectiveId);
        } catch (err) {
            console.error("Lỗi khi xóa crawl (frontend):", err?.response ?? err);
            // deleteCrawl already alerts, but keep fallback
            alert("Lỗi khi xóa cấu hình crawl. Kiểm tra console hoặc server log.");
        }
    };

    const savingOrRunning = saving || running;
    const saveDisabled = savingOrRunning || !isFormValidForSave();
    const runDisabled = running || saving || !isFormValidForRun();
    const deleteDisabled = savingOrRunning || !effectiveId;

    return (
        <Container fluid className="my-5 px-4">
            <Card className="shadow-sm">
                <Card.Body>
                    <h3 className="mb-4">Crawling</h3>
                    <p className="text-muted">
                        {effectiveId ? (
                            <>Editing crawling ID: <strong>{effectiveId}</strong></>
                        ) : (
                            <>Tạo mới cấu hình crawl (chưa lưu)</>
                        )}
                    </p>

                    {loading ? (
                        <div className="text-center py-4">
                            <Spinner animation="border" />
                            <p>Đang tải dữ liệu...</p>
                        </div>
                    ) : (
                        <>
                            <BasicInfo
                                name={name}
                                setName={setName}
                                nameError={nameError}
                                url={url}
                                setUrl={setUrl}
                                urlError={urlError}
                            />

                            <CategoriesSelection
                                crawlCategories={crawlCategories}
                                selectedCategoryId={selectedCategoryId}
                                setSelectedCategoryId={setSelectedCategoryId}
                                setShowAddCrawlCat={setShowAddCrawlCat}
                                dataCategories={dataCategories}
                                selectedDataCategoryId={selectedDataCategoryId}
                                setSelectedDataCategoryId={setSelectedDataCategoryId}
                                setShowAddDataCat={setShowAddDataCat}
                            />

                            <RunSettings
                                scheduleType={scheduleType}
                                setScheduleType={setScheduleType}
                                scheduledAt={scheduledAt}
                                setScheduledAt={setScheduledAt}
                                intervalMinutes={intervalMinutes}
                                setIntervalMinutes={setIntervalMinutes}
                                enableLoadMore={enableLoadMore}
                                setEnableLoadMore={setEnableLoadMore}
                                loadMoreSelector={loadMoreSelector}
                                setLoadMoreSelector={setLoadMoreSelector}
                                loadMoreTimes={loadMoreTimes}
                                setLoadMoreTimes={setLoadMoreTimes}
                                loadMoreDelayMs={loadMoreDelayMs}
                                setLoadMoreDelayMs={setLoadMoreDelayMs}
                                enableAntiBot={enableAntiBot}
                                setEnableAntiBot={setEnableAntiBot}
                                userAgentOverride={userAgentOverride}
                                setUserAgentOverride={setUserAgentOverride}
                                useHeadless={useHeadless}
                                setUseHeadless={setUseHeadless}
                            />

                            <ClassNamesTable
                                classNames={classNames}
                                selectedClassIds={selectedClassIds}
                                handleCheckboxChange={handleCheckboxChange}
                                handleClassNameChange={handleClassNameChange}
                                handleRemoveClassName={handleRemoveClassName}
                                handleAddClassName={handleAddClassName}
                            />

                            <div className="d-flex justify-content-end gap-2 mt-4">
                                <Button
                                    variant={saveDisabled ? "secondary" : "success"}
                                    onClick={async () => {
                                        const payload = {
                                            url,
                                            name,
                                            selectedCategoryId,
                                            selectedDataCategoryId,
                                            classNames,
                                            scheduleType,
                                            scheduledAt,
                                            intervalMinutes,
                                            enableLoadMore,
                                            loadMoreSelector,
                                            loadMoreTimes,
                                            loadMoreDelayMs,
                                            enableAntiBot,
                                            userAgentOverride,
                                            useHeadless,
                                            isValidAbsoluteUrl,
                                        };

                                        console.log("Gọi saveCrawl với payload:", payload);

                                        try {
                                            await saveCrawl(payload);
                                            console.log("saveCrawl() promise resolved - có thể đã thành công (kiểm tra backend).");
                                            alert("Lưu cấu hình thành công.");
                                        } catch (err) {
                                            // Xử lý lỗi chi tiết để debug: in ra response.data nếu có
                                            console.error("Lỗi khi lưu (frontend):", err?.response ?? err);
                                            if (err?.response) {
                                                console.error("Status:", err.response.status, "Data:", err.response.data);
                                                alert("Lỗi khi lưu cấu hình: " + (err.response.data?.message ?? JSON.stringify(err.response.data)));
                                            } else {
                                                alert("Lỗi khi lưu cấu hình. Kiểm tra console hoặc server log.");
                                            }
                                        }
                                    }}
                                    disabled={saveDisabled}
                                >
                                    {saving ? (
                                        <>
                                            <Spinner as="span" animation="border" size="sm" className="me-2" />
                                            Đang lưu...
                                        </>
                                    ) : effectiveId ? "Cập nhật cấu hình" : "Lưu cấu hình (Tạo mới)"}
                                </Button>

                                <Button
                                    variant={runDisabled ? "secondary" : "primary"}
                                    onClick={async () => {
                                        const payload = {
                                            url,
                                            name,
                                            classNames,
                                            selectedClassIds,
                                            selectedCategoryId,
                                            selectedDataCategoryId,
                                            scheduleType,
                                            scheduledAt,
                                            intervalMinutes,
                                            enableLoadMore,
                                            loadMoreSelector,
                                            loadMoreTimes,
                                            loadMoreDelayMs,
                                            enableAntiBot,
                                            userAgentOverride,
                                            useHeadless,
                                            isValidAbsoluteUrl,
                                            isFormValidForRun,
                                        };

                                        console.log("Gọi handleRun với payload:", payload, "effectiveId:", effectiveId);

                                        try {
                                            await handleRun(payload);
                                            console.log("handleRun() promise resolved - kiểm tra backend kết quả crawl.");
                                        } catch (err) {
                                            console.error("Lỗi khi chạy crawl (frontend):", err?.response ?? err);
                                            if (err?.response) {
                                                console.error("Status:", err.response.status, "Data:", err.response.data);
                                            }
                                            alert("Lỗi khi chạy crawl. Kiểm tra console hoặc server log.");
                                        }
                                    }}
                                    disabled={runDisabled}
                                >
                                    {running ? (
                                        <>
                                            <Spinner as="span" animation="border" size="sm" className="me-2" />
                                            Đang crawl...
                                        </>
                                    ) : (
                                        "🚀 Chạy Crawl"
                                    )}
                                </Button>

                                {effectiveId && (
                                    <Button
                                        variant={deleteDisabled ? "secondary" : "danger"}
                                        onClick={handleDelete}
                                        disabled={deleteDisabled}
                                    >
                                        {loading ? (
                                            <>
                                                <Spinner as="span" animation="border" size="sm" className="me-2" />
                                                Đang xóa...
                                            </>
                                        ) : (
                                            "🗑️ Xóa"
                                        )}
                                    </Button>
                                )}
                            </div>

                            <ProductsPreview
                                productsLoading={productsLoading}
                                productsError={productsError}
                                crawledProducts={crawledProducts}
                                effectiveId={effectiveId}
                                fetchProductsPreview={fetchProductsPreview}
                            />
                        </>
                    )}
                </Card.Body>
            </Card>

            <AddCategoryModal
                show={showAddCrawlCat}
                onHide={() => setShowAddCrawlCat(false)}
                title="Thêm Crawl Category"
                label="Tên Crawl Category"
                value={newCrawlCatName}
                onChange={(e) => setNewCrawlCatName(e.target.value)}
                onCreate={() => handleCreateCrawlCategory(newCrawlCatName)}
                adding={addingCrawlCat}
            />

            <AddCategoryModal
                show={showAddDataCat}
                onHide={() => setShowAddDataCat(false)}
                title="Thêm Data Category"
                label="Tên Data Category"
                value={newDataCatName}
                onChange={(e) => setNewDataCatName(e.target.value)}
                onCreate={() => handleCreateDataCategory(newDataCatName)}
                adding={addingDataCat}
            />
        </Container>
    );
}

export default CrawlingForm;
