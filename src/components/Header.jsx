import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>STUDIO N°7</Link>
      
      <nav className={styles.nav}>
        <NavLink to="/studio" className={({isActive}) => isActive ? styles.active : ''}>Студия</NavLink>
        <NavLink to="/projects" className={({isActive}) => isActive ? styles.active : ''}>Проекты</NavLink>
        <NavLink to="/approach" className={({isActive}) => isActive ? styles.active : ''}>Подход</NavLink>
        <NavLink to="/team" className={({isActive}) => isActive ? styles.active : ''}>Команда</NavLink>
        <NavLink to="/notes" className={({isActive}) => isActive ? styles.active : ''}>Заметки</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? styles.active : ''}>Написать</NavLink>
      </nav>

      <button className={styles.startBtn}>Начать</button>
    </header>
  );
}