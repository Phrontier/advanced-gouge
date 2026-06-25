import { masteryLabel, performanceTone } from "../lib/studyLogic";

type PerformanceMarkProps = {
  mastery: number;
  attempts?: number;
  label?: string;
};

export const PerformanceMark = ({ mastery, attempts = 0, label }: PerformanceMarkProps) => {
  const tone = performanceTone(mastery, attempts);
  const text = label ?? masteryLabel(mastery, attempts);

  return (
    <span className={`performance-mark performance-${tone}`} title={`${text}: ${mastery}% mastery`}>
      <span aria-hidden="true" />
      {text}
    </span>
  );
};
