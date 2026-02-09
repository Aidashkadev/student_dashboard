import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "Айдана",
  faculty: "IT",
  course: 1,
  subjects: [
    { name: "Математический анализ", teacher: "Абдрахманов А.А.", grade: 85 },
    { name: "Программирование на Python", teacher: "Садыкова Г.Б.", grade: 72 },
    { name: "Базы данных", teacher: "Жумабеков К.К.", grade: 94 },
    { name: "Английский язык", teacher: "Ли М.А.", grade: 88 }
  ]
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    levelUp: (state) => {
      if (state.course < 4) {
        state.course += 1;
      }
    },

    improveGpa: (state) => {
      if (state.subjects.length === 0) return;

      const randomIndex = Math.floor(Math.random() * state.subjects.length);
      const subject = state.subjects[randomIndex];

      const boost = Math.floor(Math.random() * 11) + 5;
      subject.grade = Math.min(100, subject.grade + boost);
    }
  }
});

export const { levelUp, improveRandomGrade } = studentSlice.actions;export default studentSlice.reducer;

// ── Функции для расчёта GPA и буквенной оценки ────────────────────────────────
// Эти функции экспортируем, чтобы использовать в компонентах

export const getLetterGrade = (grade) => {
  if (grade >= 93) return "A";
  if (grade >= 90) return "A-";
  if (grade >= 87) return "B+";
  if (grade >= 83) return "B";
  if (grade >= 80) return "B-";
  if (grade >= 77) return "C+";
  if (grade >= 73) return "C";
  if (grade >= 70) return "C-";
  if (grade >= 67) return "D+";
  if (grade >= 63) return "D";
  if (grade >= 60) return "D-";
  return "F";
};

export const getGpaValue = (letter) => {
  const map = {
    "A":   4.0,
    "A-":  3.7,
    "B+":  3.3,
    "B":   3.0,
    "B-":  2.7,
    "C+":  2.3,
    "C":   2.0,
    "C-":  1.7,
    "D+":  1.3,
    "D":   1.0,
    "D-":  0.7,
    "F":   0.0
  };
  return map[letter] || 0.0;
};

export const calculateGpa = (subjects) => {
  if (!subjects || subjects.length === 0) return "0.00";

  const total = subjects.reduce((sum, sub) => {
    const letter = getLetterGrade(sub.grade);
    return sum + getGpaValue(letter);
  }, 0);

  return (total / subjects.length).toFixed(2);
};