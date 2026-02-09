import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

export default function Header() {
  const student = useSelector((state) => state.student);

  // Безопасное получение значений (fallback-значения)
  const name = student?.name || 'Студент';
  const course = student?.course || '?';
  const faculty = student?.faculty || '—';

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🎓</span>
          <h1>Student Dashboard</h1>
        </div>

        <nav className="main-nav">
          <ul>
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  isActive ? "nav-item active" : "nav-item"
                }
                end
              >
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/profile" 
                className={({ isActive }) => 
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                Профиль
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/subjects" 
                className={({ isActive }) => 
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                Предметы
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/grades" 
                className={({ isActive }) => 
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                Оценки
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/progress" 
                className={({ isActive }) => 
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                Прогресс
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      <div className="header-right">
        <div className="user-info">
          <div className="user-details">
            <span className="user-name">{name}</span>
            <span className="user-course">
              {faculty} • {course} курс
            </span>
          </div>
          <div className="avatar">
            👤
            {/* Если хочешь реальную аватарку: */}
            {/* <img src="https://ui-avatars.com/api/?name={name}&background=2563eb&color=fff" alt="avatar" /> */}
          </div>
        </div>
      </div>
    </header>
  );
}