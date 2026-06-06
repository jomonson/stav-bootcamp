import { describe, it, expect } from "vitest";
import { computeStats } from "./computeStats";

const makeTable = (id, name, fields = []) => ({ id, name, fields });
const makeField = (primary = false) => ({ primary });
const makeRel = (startTableId, endTableId) => ({ startTableId, endTableId });

describe("computeStats", () => {
  it("returns all zeros for an empty diagram — no crash", () => {
    const result = computeStats([], []);
    expect(result.totalTables).toBe(0);
    expect(result.missingPk).toHaveLength(0);
    expect(result.unconnected).toHaveLength(0);
    expect(result.emptyTables).toHaveLength(0);
    expect(result.duplicateNames).toHaveLength(0);
  });

  it("counts total tables", () => {
    const tables = [makeTable(1, "a"), makeTable(2, "b")];
    expect(computeStats(tables, []).totalTables).toBe(2);
  });

  it("flags a table with no primary key", () => {
    const tables = [
      makeTable(1, "users", [makeField(false)]),
      makeTable(2, "orders", [makeField(true)]),
    ];
    const { missingPk } = computeStats(tables, []);
    expect(missingPk).toHaveLength(1);
    expect(missingPk[0].name).toBe("users");
  });

  it("does not flag a table that has a primary key", () => {
    const tables = [makeTable(1, "users", [makeField(true)])];
    expect(computeStats(tables, []).missingPk).toHaveLength(0);
  });

  it("flags a table in zero relationships as unconnected", () => {
    const tables = [makeTable(1, "orphan", [makeField(true)])];
    const { unconnected } = computeStats(tables, []);
    expect(unconnected).toHaveLength(1);
    expect(unconnected[0].name).toBe("orphan");
  });

  it("does not flag a table that appears in a relationship", () => {
    const tables = [makeTable(1, "orders", [makeField(true)])];
    const relationships = [makeRel(1, 2)];
    expect(computeStats(tables, relationships).unconnected).toHaveLength(0);
  });

  it("flags tables with no fields as empty", () => {
    const tables = [makeTable(1, "empty_tbl", []), makeTable(2, "full", [makeField(true)])];
    const { emptyTables } = computeStats(tables, []);
    expect(emptyTables).toHaveLength(1);
    expect(emptyTables[0].name).toBe("empty_tbl");
  });

  it("flags duplicate table names", () => {
    const tables = [makeTable(1, "users"), makeTable(2, "users"), makeTable(3, "orders")];
    const { duplicateNames } = computeStats(tables, []);
    expect(duplicateNames).toHaveLength(1);
    expect(duplicateNames[0].name).toBe("users");
  });
});
