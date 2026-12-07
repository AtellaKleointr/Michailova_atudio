import styles from './Home.module.css';
import Card from '../components/Card';

export default function Home() {
  return (
    <div className={styles.heroWrapper}>
      <div className={styles.contentSection}>
        <span className={styles.subtitle}>ПРОСТРАНСТВО ДЛЯ НОВОГО</span>
        <h1 className={styles.title}>Вдохновение<br/>в каждой детали</h1>
        <p className={styles.description}>
          Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.
        </p>
        <button className={styles.catalogBtn}>Открыть каталог</button>
      </div>

      <div className={styles.imageSection}>
        <div className={styles.imageCard}>
           <div className={styles.innerRectangle}>
              <div className={styles.shapeBig}></div>
              <div className={styles.shapeSmall}></div>
           </div>
        </div>
      </div>

      <div className={styles.cardsGrid}>
        <Card number="01" title="Идея" />
        <Card number="02" title="Подход" />
        <Card number="03" title="Результат" />
      </div>

      <div className={styles.variantText}>
        ВАРИАНТ 08 / 30
      </div>
    </div>
  );
}