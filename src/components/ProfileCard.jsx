// src/components/ProfileCard.jsx

import './ProfileCard.css';
import { calculateGpa } from '../store/studentSlice'; // ← импорт функции расчёта GPA

export default function ProfileCard({ student }) {
  if (!student) {
    return (
      <div className="profile-card loading">
        Загрузка профиля...
      </div>
    );
  }

  // Вычисляем GPA на основе предметов (если функция есть в slice)
 const gpa = calculateGpa(student.subjects);
const progress = (Number(gpa) / 4.0) * 100;
  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="avatar">👤</div>

        <div className="profile-info">
          <h2 className="profile-name">{student.name || 'Студент'}</h2>
          <p className="profile-faculty">{student.faculty || '—'}</p>
          <p className="profile-course">{student.course || '?'} курс</p>
        </div>
      </div>

      <div className="gpa-section">
        <div className="gpa-label">Текущий GPA</div>

        <div className="gpa-display">
          <div className="gpa-value">{gpa}</div>

          <div className="gpa-progress">
            <div 
  className="progress-bar" 
  style={{ 
    width: `${progress}%`,
    background: progress >= 90 ? 'linear-gradient(90deg, #10b981, #34d399)' :      // зелёный — отлично
                progress >= 75 ? 'linear-gradient(90deg, #3b82f6, #60a5fa)' :      // синий — хорошо
                progress >= 60 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' :      // жёлтый — удовлетворительно
                'linear-gradient(90deg, #ef4444, #f87171)'                         // красный — плохо
  }}
/>
            
          </div>
        </div>
      </div>
    </div>
  );
}