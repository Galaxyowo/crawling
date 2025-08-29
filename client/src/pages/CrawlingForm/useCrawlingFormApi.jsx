// File: src/components/CrawlingForm/useCrawlingFormApi.js
import { useEffect } from "react";
import axiosInstance from "../../api/axiosInstance";

export const useCrawlingFormApi = (setters) => {
    const {
        effectiveId, setEffectiveId,
        setName, setUrl,
        setSelectedCategoryId, setSelectedDataCategoryId,
        setClassNames, setSelectedClassIds,
        setScheduleType, setScheduledAt, setIntervalMinutes,
        setEnableLoadMore, setLoadMoreSelector, setLoadMoreTimes, setLoadMoreDelayMs,
        setEnableAntiBot, setUserAgentOverride, setUseHeadless,
        setCrawlCategories, setDataCategories,
        setCrawledProducts, setProductsLoading, setProductsError,
        setLoading, setSaving, setRunning,
        setAddingCrawlCat, setAddingDataCat,
        setShowAddCrawlCat, setShowAddDataCat,
        setNewCrawlCatName, setNewDataCatName,
        navigate,
    } = setters;

    const safeSet = (setter, value) => {
        if (typeof setter === "function") setter(value);
    };

    // ---- Helper: ép kiểu ID
    const normalizeId = (val) => {
        if (val === undefined || val === null || val === "") return null;
        const n = Number(val);
        return Number.isFinite(n) ? n : null;
    };

    // ---- Helper: chuẩn hóa payload trước khi gọi API
    const normalizeCrawlDataForApi = (data) => {
        const out = { ...(data || {}) };

        // Ưu tiên selected* nếu có; fallback sang camelCase/PascalCase khác nhau
        const selCat = data?.selectedCategoryId ?? data?.categoryId ?? data?.CategoryId;
        const selDataCat = data?.selectedDataCategoryId ?? data?.dataCategoryId ?? data?.DataCategoryId;

        out.categoryId = normalizeId(selCat);
        out.dataCategoryId = normalizeId(selDataCat);

        // Xóa field thừa để tránh backend bỏ qua / mapping sai
        delete out.selectedCategoryId;
        delete out.selectedDataCategoryId;
        delete out.CategoryId;
        delete out.DataCategoryId;

        return out;
    };

    // --- Load categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const [crawlRes, dataRes] = await Promise.all([
                    axiosInstance.get("/api/CrawlingCategories"),
                    axiosInstance.get("/data-categories")
                ]);
                safeSet(setCrawlCategories, Array.isArray(crawlRes.data) ? crawlRes.data : []);
                safeSet(setDataCategories, Array.isArray(dataRes.data) ? dataRes.data : []);
            } catch (err) {
                console.error("Lỗi load categories:", err);
                safeSet(setCrawlCategories, []);
                safeSet(setDataCategories, []);
            }
        };
        fetchCategories();
    }, [setCrawlCategories, setDataCategories]);

    // --- Load crawl + classnames
    useEffect(() => {
        if (!effectiveId) return;

        const fetchData = async () => {
            safeSet(setLoading, true);
            try {
                const idForUrl = Number(effectiveId);
                if (isNaN(idForUrl)) throw new Error("Invalid crawl ID");

                const [crawlRes, classRes] = await Promise.all([
                    axiosInstance.get(`/crawls/${idForUrl}`),
                    axiosInstance.get(`/crawl-classnames/by-crawl/${idForUrl}`)
                ]);

                const crawlPayload = crawlRes?.data ?? {};
                const runSettings = crawlPayload.runSettings ?? {};
                const loadMore = runSettings.loadMore ?? {};
                const antiBot = runSettings.antiBot ?? {};

                safeSet(setName, crawlPayload.name ?? "");
                safeSet(setUrl, crawlPayload.url ?? "");
                // Giữ null nếu không có ID
                safeSet(setSelectedCategoryId, crawlPayload.categoryId ? String(crawlPayload.categoryId) : null);
                safeSet(setSelectedDataCategoryId, crawlPayload.dataCategoryId ? String(crawlPayload.dataCategoryId) : null);

                safeSet(setScheduleType, runSettings.scheduleType ?? "now");
                if (runSettings.scheduledAt) {
                    const d = new Date(runSettings.scheduledAt);
                    const localStr = !isNaN(d.getTime())
                        ? new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
                        : "";
                    safeSet(setScheduledAt, localStr);
                } else {
                    safeSet(setScheduledAt, "");
                }
                safeSet(setIntervalMinutes, runSettings.intervalMinutes ?? 60);

                safeSet(setEnableLoadMore, Boolean(loadMore.enabled));
                safeSet(setLoadMoreSelector, loadMore.selector ?? ".load-more");
                safeSet(setLoadMoreTimes, loadMore.times ?? 3);
                safeSet(setLoadMoreDelayMs, loadMore.delayMs ?? 800);

                safeSet(setEnableAntiBot, Boolean(antiBot.enabled));
                safeSet(setUserAgentOverride, antiBot.userAgent ?? "");
                safeSet(setUseHeadless, antiBot.useHeadless ?? true);

                const loadedClassNames = (classRes?.data ?? []).map(c => ({
                    id: c.id ?? Date.now() + Math.random(),
                    label: c.label ?? "",
                    classname: c.classname ?? "",
                    categoryId: c.categoryId ?? undefined
                }));
                safeSet(setClassNames, loadedClassNames);
                safeSet(setSelectedClassIds, loadedClassNames.map(c => c.id));

                await fetchProductsPreview(idForUrl);

                // --- Tự động lưu product metadata sau khi crawl xong
                if (Array.isArray(crawlPayload.products)) {
                    for (let product of crawlPayload.products) {
                        const productId = product.id;
                        if (!productId) continue;
                        await saveProductMetadata(productId, loadedClassNames);
                    }
                }

            } catch (err) {
                console.error("Lỗi khi tải crawl:", err);
                alert("Lỗi tải dữ liệu cấu hình crawl. Kiểm tra console hoặc server log.");
                safeSet(setName, "");
                safeSet(setUrl, "");
                safeSet(setClassNames, []);
                safeSet(setSelectedClassIds, []);
            } finally {
                safeSet(setLoading, false);
            }
        };

        fetchData();
    }, [effectiveId]);

    // --- Fetch products preview
    const fetchProductsPreview = async (id) => {
        if (!id) return;
        safeSet(setProductsLoading, true);
        safeSet(setProductsError, "");
        try {
            const res = await axiosInstance.get(`/api/product-detail/by-crawl/${id}`);
            const data = Array.isArray(res.data) ? res.data : [];
            safeSet(setCrawledProducts, data);
        } catch (err) {
            console.error("Lỗi khi lấy product preview:", err);
            safeSet(setProductsError, "Không thể tải dữ liệu đã crawl.");
            safeSet(setCrawledProducts, []);
        } finally {
            safeSet(setProductsLoading, false);
        }
    };

    // --- Lưu classnames thành product metadata
    const saveProductMetadata = async (productId, classNames) => {
        if (!productId || !Array.isArray(classNames)) return;

        const payload = classNames.map(c => ({
            key: c.label,
            value: c.classname
        }));

        try {
            await axiosInstance.post(`/api/product-meta/${productId}`, payload);
            console.log(`Product metadata saved for product ${productId}`);
        } catch (err) {
            console.error("Lỗi khi lưu product metadata:", err);
        }
    };

    // --- Chạy crawl
    const handleRun = async (crawlData) => {
        if (!effectiveId) {
            alert("Không có ID crawl để chạy.");
            return;
        }
        try {
            safeSet(setRunning, true);

            // 🔸 Chuẩn hóa payload trước khi gửi
            const normalized = normalizeCrawlDataForApi(crawlData);
            console.log("[handleRun] payload:", normalized);

            const res = await axiosInstance.post(`/crawler/run/${effectiveId}`, normalized);
            const data = res.data;
            if (data?.success) {
                alert("Crawl thành công!");
                // Sau khi crawl thành công, lưu cấu hình lại DB (PUT)
                await saveCrawl(normalized);
            } else {
                alert("Crawl thất bại: " + (data?.message ?? "Lỗi không xác định"));
            }
        } catch (err) {
            console.error("Lỗi khi chạy crawl:", err);
            alert("Lỗi khi chạy crawl. Kiểm tra console hoặc server log.");
        } finally {
            safeSet(setRunning, false);
        }
    };

    // --- Lưu crawl
    const saveCrawl = async (crawlData) => {
        try {
            safeSet(setSaving, true);

            // 🔸 Chuẩn hóa payload trước khi lưu
            const payload = normalizeCrawlDataForApi(crawlData);
            console.log("[saveCrawl] payload:", payload);

            let res;
            if (effectiveId) {
                res = await axiosInstance.put(`/crawls/${effectiveId}`, payload);
            } else {
                res = await axiosInstance.post("/crawls", payload);
                if (res.data?.id) safeSet(setEffectiveId, res.data.id);
            }
            console.log("Lưu crawl thành công!");
        } catch (err) {
            console.error("Lỗi khi lưu crawl:", err);
            throw err;
        } finally {
            safeSet(setSaving, false);
        }
    };

    // --- Thêm Crawl Category
    const handleCreateCrawlCategory = async (name) => {
        if (!name) return;
        try {
            safeSet(setAddingCrawlCat, true);
            const res = await axiosInstance.post("/api/CrawlingCategories", { name });
            const newCat = res.data;
            safeSet(setCrawlCategories, (prev) => [...prev, newCat]);
            setShowAddCrawlCat(false);
            setNewCrawlCatName("");
        } catch (err) {
            console.error("Lỗi khi tạo Crawl Category:", err);
            alert("Không thể tạo Crawl Category");
        } finally {
            safeSet(setAddingCrawlCat, false);
        }
    };

    // --- Thêm Data Category
    const handleCreateDataCategory = async (name) => {
        if (!name) return;
        try {
            safeSet(setAddingDataCat, true);
            const res = await axiosInstance.post("/data-categories", { name });
            const newCat = res.data;
            safeSet(setDataCategories, (prev) => [...prev, newCat]);
            setShowAddDataCat(false);
            setNewDataCatName("");
        } catch (err) {
            console.error("Lỗi khi tạo Data Category:", err);
            alert("Không thể tạo Data Category");
        } finally {
            safeSet(setAddingDataCat, false);
        }
    };

    // --- Xóa crawl
    const deleteCrawl = async (id) => {
        if (!id) return;
        try {
            safeSet(setLoading, true);
            await axiosInstance.delete(`/crawls/${id}`);
            alert("Xóa crawl thành công!");
            navigate("/crawls");
        } catch (err) {
            console.error("Lỗi khi xóa crawl:", err);
            alert("Không thể xóa crawl");
        } finally {
            safeSet(setLoading, false);
        }
    };

    const datetimeLocalToISOString = (localStr) => {
        if (!localStr) return null;
        const d = new Date(localStr);
        return isNaN(d.getTime()) ? null : d.toISOString();
    };

    return {
        fetchProductsPreview,
        saveProductMetadata,
        handleRun,
        saveCrawl,
        handleCreateCrawlCategory,
        handleCreateDataCategory,
        deleteCrawl,
        datetimeLocalToISOString,
    };
};
