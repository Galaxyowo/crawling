// File: src/components/CrawlingForm/RunSettings.js
import React from "react";
import { Form, Row, Col, InputGroup } from "react-bootstrap";

function RunSettings({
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
}) {
    return (
        <>
            <hr />
            <h5>⚙️ Cấu hình chạy (Scheduling & Advanced)</h5>

            <Row className="g-3 align-items-end">
                <Col md={4}>
                    <Form.Group>
                        <Form.Label>Kiểu chạy</Form.Label>
                        <Form.Select value={scheduleType} onChange={(e) => setScheduleType(e.target.value)}>
                            <option value="now">Chạy ngay (Now)</option>
                            <option value="at">Lên lịch 1 lần (At)</option>
                            <option value="interval">Lặp theo khoảng (Interval)</option>
                        </Form.Select>
                        <Form.Text className="text-muted">Chọn kiểu chạy phù hợp.</Form.Text>
                    </Form.Group>
                </Col>

                {scheduleType === "at" && (
                    <Col md={4}>
                        <Form.Group>
                            <Form.Label>Thời gian (local)</Form.Label>
                            <Form.Control
                                type="datetime-local"
                                value={scheduledAt}
                                onChange={(e) => setScheduledAt(e.target.value)}
                            />
                            <Form.Text className="text-muted">Thời gian chạy (local timezone).</Form.Text>
                        </Form.Group>
                    </Col>
                )}

                {scheduleType === "interval" && (
                    <Col md={4}>
                        <Form.Group>
                            <Form.Label>Khoảng lặp (phút)</Form.Label>
                            <InputGroup>
                                <Form.Control
                                    type="number"
                                    min={1}
                                    value={intervalMinutes}
                                    onChange={(e) => setIntervalMinutes(Number(e.target.value))}
                                />
                                <InputGroup.Text>phút</InputGroup.Text>
                            </InputGroup>
                            <Form.Text className="text-muted">Ví dụ: 60 = chạy mỗi 60 phút.</Form.Text>
                        </Form.Group>
                    </Col>
                )}
            </Row>

            <Row className="g-3 mt-3">
                <Col md={6}>
                    <Form.Check
                        type="switch"
                        id="enable-loadmore"
                        label="Bật load more (tự click nút 'load more')"
                        checked={enableLoadMore}
                        onChange={(e) => setEnableLoadMore(e.target.checked)}
                    />
                    {enableLoadMore && (
                        <div className="mt-2">
                            <Form.Group className="mb-2">
                                <Form.Label>Selector của nút LoadMore</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={loadMoreSelector}
                                    onChange={(e) => setLoadMoreSelector(e.target.value)}
                                    placeholder=".load-more, button.load-more, #loadMoreBtn"
                                />
                            </Form.Group>

                            <Row>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label>Số lần click</Form.Label>
                                        <Form.Control
                                            type="number"
                                            min={1}
                                            value={loadMoreTimes}
                                            onChange={(e) => setLoadMoreTimes(Number(e.target.value))}
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label>Delay giữa các click (ms)</Form.Label>
                                        <Form.Control
                                            type="number"
                                            min={0}
                                            value={loadMoreDelayMs}
                                            onChange={(e) => setLoadMoreDelayMs(Number(e.target.value))}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>
                        </div>
                    )}
                </Col>

                <Col md={6}>
                    <Form.Check
                        type="switch"
                        id="enable-antibot"
                        label="Bật tuỳ chọn chống bot (User-Agent / headless)"
                        checked={enableAntiBot}
                        onChange={(e) => setEnableAntiBot(e.target.checked)}
                    />
                    {enableAntiBot && (
                        <div className="mt-2">
                            <Form.Group className="mb-2">
                                <Form.Label>User-Agent (tuỳ chọn)</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={userAgentOverride}
                                    onChange={(e) => setUserAgentOverride(e.target.value)}
                                    placeholder="Ví dụ: Mozilla/5.0 (Windows NT 10.0; Win64; x64)..."
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Check
                                    type="checkbox"
                                    id="use-headless"
                                    label="Chạy ở chế độ headless (nếu backend hỗ trợ)"
                                    checked={useHeadless}
                                    onChange={(e) => setUseHeadless(e.target.checked)}
                                />
                            </Form.Group>
                        </div>
                    )}
                </Col>
            </Row>

            <hr />
        </>
    );
}

export default RunSettings;
