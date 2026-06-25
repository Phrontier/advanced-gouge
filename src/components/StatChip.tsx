type StatChipProps = {
  label: string;
  value: string | number;
  active?: boolean;
  onClick?: () => void;
};

export const StatChip = ({ label, value, active = false, onClick }: StatChipProps) => (
  onClick ? (
    <button className={`stat-chip ${active ? "is-active" : ""}`} type="button" onClick={onClick}>
      <strong>{value}</strong>
      <span>{label}</span>
    </button>
  ) : (
    <div className="stat-chip">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
);
