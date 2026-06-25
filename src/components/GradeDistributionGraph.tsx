import type { DeckStats, PerformanceGrade } from "../types";

const gradeOrder: PerformanceGrade[] = ["New", "Again", "Hard", "Good", "Easy"];

type GradeDistributionGraphProps = {
  stats: DeckStats;
};

export const GradeDistributionGraph = ({ stats }: GradeDistributionGraphProps) => {
  const total = Math.max(1, stats.totalCards);

  return (
    <div className="grade-graph" aria-label={`Overall grade ${stats.grade}`}>
      <div className="grade-graph-summary">
        <div>
          <span>Performance</span>
          <strong>{stats.grade}</strong>
        </div>
        <p>{stats.averageMastery}% average</p>
      </div>
      <div className="grade-bar" aria-hidden="true">
        {gradeOrder.map((grade) => {
          const count = stats.gradeDistribution[grade];
          return (
            <span
              key={grade}
              className={`grade-segment grade-${grade.toLowerCase()}`}
              style={{ flexGrow: count, flexBasis: count === 0 ? 0 : `${(count / total) * 100}%` }}
            />
          );
        })}
      </div>
      <div className="grade-legend">
        {gradeOrder.map((grade) => (
          <span key={grade} className={`legend-item grade-${grade.toLowerCase()}`}>
            <i aria-hidden="true" />
            {grade}
          </span>
        ))}
      </div>
    </div>
  );
};
