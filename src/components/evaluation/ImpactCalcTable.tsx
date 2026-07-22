import { useEffect, useRef, useState } from "react";
import { Expander } from "../common/Expander";
import { useTabsContext } from "../../context/TabsContext";
import type { ImpactCalcRow } from "../../types/idea";
import styles from "./ImpactCalcTable.module.css";

interface ImpactCalcTableProps {
  rows: ImpactCalcRow[];
  globalAssumptions: string[];
}

export function ImpactCalcTable({ rows, globalAssumptions }: ImpactCalcTableProps) {
  const { targetImpactRowId, clearTargetImpactRow } = useTabsContext();
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());
  const rowRefs = useRef<Map<number, HTMLTableRowElement>>(new Map());

  useEffect(() => {
    if (targetImpactRowId === null) return;

    setExpandedIds((prev) => new Set(prev).add(targetImpactRowId));
    rowRefs.current.get(targetImpactRowId)?.scrollIntoView({ behavior: "smooth", block: "center" });
    clearTargetImpactRow();
  }, [targetImpactRowId, clearTargetImpactRow]);

  const toggleRow = (ideaId: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(ideaId)) {
        next.delete(ideaId);
      } else {
        next.add(ideaId);
      }
      return next;
    });
  };

  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Impact Hypothesis Calculation</h3>
      <p className={styles.subtitle}>
        Annual Frequency × (Current Hrs/Cycle - AI Assisted Hrs/Cycle) = Annual Hrs Saved in Year 1
      </p>
      {rows.length === 0 ? (
        <p className={styles.empty}>Calculation data coming soon.</p>
      ) : (
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <colgroup>
              <col className={styles.colToggle} />
              <col className={styles.colRank} />
              <col className={styles.colIdea} />
              <col className={styles.colNumber} />
              <col className={styles.colNumber} />
              <col className={styles.colNumber} />
              <col className={styles.colNumber} />
            </colgroup>
            <thead>
              <tr>
                <th></th>
                <th>Rank</th>
                <th>Idea</th>
                <th>Annual Frequency</th>
                <th>
                  Current
                  <br />
                  Hrs / Cycle
                </th>
                <th>
                  AI Assisted
                  <br />
                  Hrs / Cycle
                </th>
                <th>Annual 
                  <br />Hrs Saved
                  <br />in Year 1
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const isExpanded = expandedIds.has(row.ideaId);
                return (
                  <RowGroup
                    key={row.ideaId}
                    row={row}
                    isExpanded={isExpanded}
                    onToggle={() => toggleRow(row.ideaId)}
                    registerRef={(el) => {
                      if (el) rowRefs.current.set(row.ideaId, el);
                      else rowRefs.current.delete(row.ideaId);
                    }}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <div className={styles.globalAssumptions}>
        <h4 className={styles.globalAssumptionsTitle}>Global Assumptions</h4>
        <ul className={styles.globalAssumptionsList}>
          {globalAssumptions.map((assumption, i) => (
            <li key={i}>{assumption}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RowGroup({
  row,
  isExpanded,
  onToggle,
  registerRef,
}: {
  row: ImpactCalcRow;
  isExpanded: boolean;
  onToggle: () => void;
  registerRef: (el: HTMLTableRowElement | null) => void;
}) {
  return (
    <>
      <tr ref={registerRef} className={styles.row}>
        <td>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={isExpanded}
            aria-controls={`impact-row-${row.ideaId}`}
            onClick={onToggle}
          >
            <span className={styles.chevron} aria-hidden="true">
              {isExpanded ? "▼" : "▶"}
            </span>
          </button>
        </td>
        <td>{row.rank}</td>
        <td>{row.idea}</td>
        <td>{row.annualFrequency}</td>
        <td>{row.currentHoursPerCycle}</td>
        <td>{row.aiAssistedHoursPerCycle}</td>
        <td>{row.annualHoursReturned}</td>
      </tr>
      <tr className={styles.assumptionsRow}>
        <td colSpan={7}>
          <Expander in={isExpanded} id={`impact-row-${row.ideaId}`}>
            <div className={styles.assumptionsInner}>
              <p className={styles.assumptionsLabel}>Assumptions</p>
              {row.assumptions ? (
                <dl className={styles.assumptionsList}>
                  {row.assumptions.map((assumption) => (
                    <div key={assumption.label} className={styles.assumptionsItem}>
                      <dt className={styles.assumptionsItemLabel}>{assumption.label}</dt>
                      <dd className={styles.assumptionsText}>{assumption.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className={styles.assumptionsText}>Assumptions coming soon.</p>
              )}
            </div>
          </Expander>
        </td>
      </tr>
    </>
  );
}
