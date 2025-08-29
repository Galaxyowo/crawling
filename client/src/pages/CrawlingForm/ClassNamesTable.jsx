import React from "react";
import { Table, Form, Button } from "react-bootstrap";

function ClassNamesTable({
    classNames,
    selectedClassIds,
    handleCheckboxChange,
    handleClassNameChange,
    handleRemoveClassName,
    handleAddClassName,
}) {
    return (
        <Table bordered responsive hover className="align-middle">
            <thead className="table-dark">
                <tr>
                    <th>Chọn</th>
                    <th>Tên Trường (Label)</th>
                    <th>Class Name (CSS Selector)</th>
                    <th>Xóa</th>
                </tr>
            </thead>
            <tbody>
                {classNames.map((c) => {
                    const isSelected = selectedClassIds.includes(c.id);
                    // nếu đã chọn nhưng classname trống thì vẫn highlight
                    const invalidSelected = isSelected && (!c.classname || c.classname.trim() === "");
                    return (
                        <tr key={c.id} className={invalidSelected ? "row-invalid" : ""}>
                            <td className="text-center">
                                <Form.Check
                                    id={`chk-${c.id}`}
                                    name={`chk-${c.id}`}
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleCheckboxChange(c.id)}
                                />
                            </td>

                            <td>
                                <Form.Control
                                    id={`label-${c.id}`}
                                    name={`label-${c.id}`}
                                    type="text"
                                    value={c.label}
                                    onChange={(e) => handleClassNameChange(c.id, "label", e.target.value)}
                                    placeholder="Nhập tên trường (ví dụ Giá, Tên sản phẩm)"
                                />
                            </td>

                            <td>
                                <Form.Control
                                    id={`classname-${c.id}`}
                                    name={`classname-${c.id}`}
                                    type="text"
                                    value={c.classname}
                                    onChange={(e) => handleClassNameChange(c.id, "classname", e.target.value)}
                                    placeholder="Nhập CSS selector (có thể bỏ trống)"
                                    autoComplete="off"
                                />
                            </td>

                            <td className="text-center">
                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => handleRemoveClassName(c.id)}
                                >
                                    ❌
                                </Button>
                            </td>
                        </tr>
                    );
                })}

                {classNames.length === 0 && (
                    <tr>
                        <td colSpan={4} className="text-center text-muted">
                            Chưa có class name nào. Hãy thêm mới.
                        </td>
                    </tr>
                )}

                <tr>
                    <td colSpan={4} className="text-center">
                        <Button variant="success" onClick={handleAddClassName}>
                            ➕ Thêm ClassName
                        </Button>
                    </td>
                </tr>
            </tbody>
        </Table>
    );
}

export default ClassNamesTable;
