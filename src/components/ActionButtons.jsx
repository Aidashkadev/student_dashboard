// src/components/ActionButtons.jsx
import './ActionButtons.css';

export default function ActionButtons({ onLevelUp, onImproveGpa, course = 1 }) {
  const canLevelUp = course < 4;

  return (
    <div className="action-buttons card">
      <button
        className="btn btn-level"
        onClick={onLevelUp}
        disabled={!canLevelUp}
        title={!canLevelUp ? "Максимальный курс достигнут (4 курс)" : ""}
      >
        Повысить курс ↑
      </button>

      <button
        className="btn btn-gpa"
        onImproveGpa={() => dispatch(improveGpa())}
        title="Повышает оценку по случайному предмету (+5…+15 баллов)"
      >
        Улучшить оценку по предмету +
      </button>
    </div>
  );
}