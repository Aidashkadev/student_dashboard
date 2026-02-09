import { Newspaper, Bell } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { levelUp, improveRandomGrade } from './store/studentSlice';  // ← исправлено: improveRandomGrade

import Header from './components/layout/Header';
import ProfileCard from './components/ProfileCard';
import Subjects from './components/Subjects';
import ActionButtons from './components/ActionButtons';

import { useState, useEffect } from 'react';
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

import './App.css';

function App() {
  const student = useSelector((state) => state.student);
  const dispatch = useDispatch();

  // ── Данные из JSON (дополнительный контент) ───────────────────────────────
  const [jsonData, setJsonData] = useState(null);
  const [loadingJson, setLoadingJson] = useState(true);

  useEffect(() => {
    const loadJson = async () => {
      await new Promise(r => setTimeout(r, 1500)); // имитация задержки 1.5 сек

      try {
        const res = await fetch('/data/extra-data.json');
        const data = await res.json();
        setJsonData(data);
      } catch (err) {
        console.error('Ошибка загрузки JSON', err);
      } finally {
        setLoadingJson(false);
      }
    };

    loadJson();
  }, []);

  if (!student) {
    return (
      <div style={{ padding: '50px', textAlign: 'center', color: '#dc2626' }}>
        <h1>Данные студента не загрузились</h1>
        <p>Проверьте Redux store в main.jsx</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Header />

      <main className="dashboard-main">
        <h1 className="dashboard-title">
          Student Dashboard <span className="emoji">🎓</span>
        </h1>

        <div className="content-grid">
          {/* Левая колонка — профиль */}
          <ProfileCard student={student} />

          {/* Правая колонка — предметы + кнопки */}
          <div className="right-column">
            <Subjects subjects={student.subjects} />

            <ActionButtons
              onLevelUp={() => dispatch(levelUp())}
              onImproveGpa={() => dispatch(improveRandomGrade())}  // ← исправлено здесь
              course={student.course}
            />
          </div>
        </div>

        {/* ── Дополнительный контент из JSON ──────── */}
        {loadingJson ? (
          <div className="json-loading">
            <div className="spinner"></div>
            Загрузка дополнительного контента...
          </div>
        ) : jsonData ? (
          <div className="extra-content">
            {/* Новости */}
            <section className="news-block">
              <h3>
                <Newspaper size={24} className="section-icon" /> Последние новости
              </h3>
              <div className="news-grid">
                {jsonData.news.map(item => (
                  <div key={item.id} className="news-item">
                    <h4>{item.title}</h4>
                    <small>{item.date}</small>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Объявления LIST/DETAIL */}
            <section className="announcements">
              <h3>
                <Bell size={24} className="section-icon" /> Объявления
              </h3>

              <Routes>
                <Route
                  path="/"
                  element={
                    <ul className="announce-list">
                      {jsonData.announcements.map(ann => (
                        <li key={ann.id}>
                          <Link to={`/announce/${ann.id}`} className="announce-link">
                            {ann.title}
                          </Link>
                          <small>{ann.date}</small>
                        </li>
                      ))}
                    </ul>
                  }
                />
                <Route
                  path="/announce/:id"
                  element={<AnnounceDetail announcements={jsonData.announcements} />}
                />
              </Routes>
            </section>
          </div>
        ) : null}
      </main>
    </div>
  );
}

// Детальная страница объявления
function AnnounceDetail({ announcements }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const announce = announcements.find(a => a.id === Number(id));

  if (!announce) return <div>Объявление не найдено</div>;

  return (
    <div className="announce-detail">
      <button onClick={() => navigate('/')} className="back-btn">
        ← Назад
      </button>
      <h2>{announce.title}</h2>
      <small>{announce.date}</small>
      <p>{announce.fullText}</p>
    </div>
  );
}

export default App;