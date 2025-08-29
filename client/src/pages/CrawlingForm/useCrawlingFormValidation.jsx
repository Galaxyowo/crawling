// File: src/components/CrawlingForm/useCrawlingFormValidation.js
import { useEffect } from "react";

export const useCrawlingFormValidation = ({
    name,
    setNameError,
    url,
    urlError,       // ✅ thêm urlError vào props
    setUrlError,
    classNames,
    selectedClassIds,
    effectiveId,
    scheduleType,
    scheduledAt,
    intervalMinutes,
}) => {
    // Validation: name
    useEffect(() => {
        if (!name || name.trim() === "") {
            setNameError("Tên là bắt buộc.");
        } else {
            setNameError("");
        }
    }, [name, setNameError]);

    // Helpers để validate url
    const hasHttpScheme = (s) => /^https?:\/\//i.test(s || "");
    const isValidAbsoluteUrl = (s) => {
        if (!s || typeof s !== "string") return false;
        if (!hasHttpScheme(s)) return false;
        try {
            new URL(s);
            return true;
        } catch {
            return false;
        }
    };

    // Validation: url
    useEffect(() => {
        if (!url || url.trim() === "") {
            setUrlError("URL là bắt buộc.");
        } else if (!hasHttpScheme(url)) {
            setUrlError("URL phải bắt đầu bằng http:// hoặc https://");
        } else if (!isValidAbsoluteUrl(url)) {
            setUrlError("URL không hợp lệ.");
        } else {
            setUrlError("");
        }
    }, [url, setUrlError]);

    // Check form hợp lệ để lưu
    const isFormValidForSave = () => {
        if (!name || name.trim() === "") return false;
        if (!url || url.trim() === "") return false;
        if (urlError) return false; // ✅ giờ có urlError hợp lệ rồi
        if (classNames.length === 0) return false;
        return classNames.some((c) => c.classname && c.classname.trim() !== "");
    };

    // Check form hợp lệ để chạy
    const isFormValidForRun = () => {
        if (!effectiveId) return false;
        if (selectedClassIds.length === 0) return false;
        if (!name || name.trim() === "") return false;
        if (!url || url.trim() === "" || urlError) return false;
        const selected = classNames.filter((c) => selectedClassIds.includes(c.id));
        if (!selected.every((c) => c.classname && c.classname.trim() !== "")) return false;
        if (scheduleType === "at" && !scheduledAt) return false;
        if (scheduleType === "interval" && (!intervalMinutes || Number(intervalMinutes) <= 0)) return false;
        return true;
    };

    return {
        isValidAbsoluteUrl,
        isFormValidForSave,
        isFormValidForRun,
    };
};
