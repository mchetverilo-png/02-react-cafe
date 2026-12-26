import type { VoteType } from "../../types/votes";
import styles from "./VoteOptions.module.css";

interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

interface VoteButton {
  type: VoteType;
  label: string;
}

const VOTE_BUTTONS: VoteButton[] = [
  { type: "good", label: "Good" },
  { type: "neutral", label: "Neutral" },
  { type: "bad", label: "Bad" },
];

function VoteOptions({ onVote, onReset, canReset }: VoteOptionsProps) {
  return (
    <div className={styles.container}>
      {VOTE_BUTTONS.map(({ type, label }) => (
        <button
          key={type}
          type="button"
          className={styles.button}
          onClick={() => onVote(type)}
        >
          {label}
        </button>
      ))}
      {canReset && (
        <button
          type="button"
          className={`${styles.button} ${styles.reset}`}
          onClick={onReset}
        >
          Reset
        </button>
      )}
    </div>
  );
}

export default VoteOptions;
