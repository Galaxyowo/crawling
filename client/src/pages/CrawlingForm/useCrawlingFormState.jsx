// File: src/components/CrawlingForm/useCrawlingFormState.js
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const useCrawlingFormState = () => {
    const { crawlingId: crawlingIdFromParam } = useParams();
    const navigate = useNavigate();

    // Main fields
    const [effectiveId, setEffectiveId] = useState(crawlingIdFromParam ?? null);
    const [name, setName] = useState("");
    const [nameError, setNameError] = useState("");
    const [url, setUrl] = useState("");
    const [urlError, setUrlError] = useState("");

    // Class names
    const [classNames, setClassNames] = useState([]);
    const [selectedClassIds, setSelectedClassIds] = useState([]);

    // Flags
    const [loading, setLoading] = useState(false);
    const [running, setRunning] = useState(false); // <-- chạy crawl
    const [saving, setSaving] = useState(false);

    // Categories
    const [crawlCategories, setCrawlCategories] = useState([]);
    const [dataCategories, setDataCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const [selectedDataCategoryId, setSelectedDataCategoryId] = useState("");

    // Modals for creating categories
    const [showAddCrawlCat, setShowAddCrawlCat] = useState(false);
    const [newCrawlCatName, setNewCrawlCatName] = useState("");
    const [addingCrawlCat, setAddingCrawlCat] = useState(false);
    const [showAddDataCat, setShowAddDataCat] = useState(false);
    const [newDataCatName, setNewDataCatName] = useState("");
    const [addingDataCat, setAddingDataCat] = useState(false);

    // Crawled products preview
    const [crawledProducts, setCrawledProducts] = useState([]);
    const [productsLoading, setProductsLoading] = useState(false);
    const [productsError, setProductsError] = useState("");

    // Run scheduling & advanced settings
    const [scheduleType, setScheduleType] = useState("now"); // 'now' | 'at' | 'interval'
    const [scheduledAt, setScheduledAt] = useState(""); // datetime-local value
    const [intervalMinutes, setIntervalMinutes] = useState(60); // repeat interval in minutes

    // Load-more settings
    const [enableLoadMore, setEnableLoadMore] = useState(false);
    const [loadMoreSelector, setLoadMoreSelector] = useState(".load-more");
    const [loadMoreTimes, setLoadMoreTimes] = useState(3);
    const [loadMoreDelayMs, setLoadMoreDelayMs] = useState(800); // ms between clicks

    // Anti-bot settings
    const [enableAntiBot, setEnableAntiBot] = useState(false);
    const [userAgentOverride, setUserAgentOverride] = useState("");
    const [useHeadless, setUseHeadless] = useState(true);

    return {
        // Main
        effectiveId, setEffectiveId,
        name, setName,
        nameError, setNameError,
        url, setUrl,
        urlError, setUrlError,

        // Class names
        classNames, setClassNames,
        selectedClassIds, setSelectedClassIds,

        // Flags
        loading, setLoading,
        running, setRunning,
        saving, setSaving,

        // Categories
        crawlCategories, setCrawlCategories,
        dataCategories, setDataCategories,
        selectedCategoryId, setSelectedCategoryId,
        selectedDataCategoryId, setSelectedDataCategoryId,

        // Modals
        showAddCrawlCat, setShowAddCrawlCat,
        newCrawlCatName, setNewCrawlCatName,
        addingCrawlCat, setAddingCrawlCat,
        showAddDataCat, setShowAddDataCat,
        newDataCatName, setNewDataCatName,
        addingDataCat, setAddingDataCat,

        // Crawled products
        crawledProducts, setCrawledProducts,
        productsLoading, setProductsLoading,
        productsError, setProductsError,

        // Run scheduling
        scheduleType, setScheduleType,
        scheduledAt, setScheduledAt,
        intervalMinutes, setIntervalMinutes,

        // Load-more
        enableLoadMore, setEnableLoadMore,
        loadMoreSelector, setLoadMoreSelector,
        loadMoreTimes, setLoadMoreTimes,
        loadMoreDelayMs, setLoadMoreDelayMs,

        // Anti-bot
        enableAntiBot, setEnableAntiBot,
        userAgentOverride, setUserAgentOverride,
        useHeadless, setUseHeadless,

        // Navigation
        navigate,
    };
};
