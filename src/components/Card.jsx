import styles from './Card.module.css';

export default function Card({ number, title }) {
  return (
    <div className={styles.card}>
      <span className={styles.number}>{number}</span>
      <span className={styles.title}>{title}</span>
    </div>
  );
}