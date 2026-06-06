export function computeStats(tables, relationships) {
  return {
    totalTables: tables.length,
    missingPk: tables.filter((t) => !t.fields.some((f) => f.primary)),
    unconnected: tables.filter(
      (t) =>
        !relationships.some(
          (r) => r.startTableId === t.id || r.endTableId === t.id
        )
    ),
    emptyTables: tables.filter((t) => t.fields.length === 0),
    duplicateNames: tables.filter(
      (t, i, arr) => arr.findIndex((x) => x.name === t.name) !== i
    ),
  };
}
