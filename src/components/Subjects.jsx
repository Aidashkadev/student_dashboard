// src/components/Subjects.jsx
import './Subjects.css';
import { getLetterGrade } from '../store/studentSlice';

export default function Subjects({ subjects = [] }) {
  if (!subjects?.length) {
    return (
      <div className="subjects-card">
        <h3>Мои предметы</h3>
        <p className="no-subjects">Предметы пока не добавлены</p>
      </div>
    );
  }

  return (
    <div className="subjects-card">
      <h3 className="subjects-title">Мои предметы</h3>

      <div className="subjects-table-wrapper">
        <table className="subjects-table">
          <thead>
            <tr>
              <th>Предмет</th>
              <th>Преподаватель</th>
              <th>Оценка</th>
              <th>Буква</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub, index) => {
              const letter = getLetterGrade(sub.grade);

              return (
                <tr key={index}>
                  <td className="subject-name">{sub.name}</td>
                  <td className="teacher-name">{sub.teacher}</td>
                  <td className="grade-cell">{sub.grade}/100</td>
                  <td className={`letter-grade ${letter}`}>{letter}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}