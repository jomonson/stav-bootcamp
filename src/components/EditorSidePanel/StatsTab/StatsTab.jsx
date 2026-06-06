import { useTranslation } from "react-i18next";
import useDiagram from "../../../hooks/useDiagram";
import { computeStats } from "./computeStats";

function StatCard({ label, value, warn, children }) {
  return (
    <div className={`rounded-md border p-3 ${warn ? "border-yellow-400" : "border-color"}`}>
      <div className="flex justify-between items-center">
        <span className="font-medium">{label}</span>
        <span className={`font-bold text-lg ${warn ? "text-yellow-500" : ""}`}>{value}</span>
      </div>
      {children}
    </div>
  );
}

export default function StatsTab() {
  const { tables, relationships } = useDiagram();
  const { t } = useTranslation();

  const { totalTables, missingPk, unconnected, emptyTables, duplicateNames } =
    computeStats(tables, relationships);

  return (
    <div className="p-2 flex flex-col gap-3">
      <StatCard label={t("total_tables")} value={totalTables} />

      <StatCard label={t("missing_pk")} value={missingPk.length} warn={missingPk.length > 0}>
        {missingPk.map((tbl) => (
          <div key={tbl.id} className="text-sm opacity-75 pl-2">
            • {tbl.name}
          </div>
        ))}
      </StatCard>

      <StatCard label={t("no_connections")} value={unconnected.length} warn={unconnected.length > 0}>
        {unconnected.map((tbl) => (
          <div key={tbl.id} className="text-sm opacity-75 pl-2">
            • {tbl.name}
          </div>
        ))}
      </StatCard>

      <StatCard label={t("empty_tables")} value={emptyTables.length} warn={emptyTables.length > 0}>
        {emptyTables.map((tbl) => (
          <div key={tbl.id} className="text-sm opacity-75 pl-2">
            • {tbl.name}
          </div>
        ))}
      </StatCard>

      <StatCard label={t("duplicate_table_names")} value={duplicateNames.length} warn={duplicateNames.length > 0}>
        {duplicateNames.map((tbl) => (
          <div key={tbl.id} className="text-sm opacity-75 pl-2">
            • {tbl.name}
          </div>
        ))}
      </StatCard>
    </div>
  );
}
