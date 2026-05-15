import styles from './prep.module.css';

export default function PrepPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Interview Prep <span className="gradient-text">Pro</span></h1>
        <p className={styles.subtitle}>Practice makes perfect. Simulate real interviews with our AI.</p>
      </header>

      <div className={styles.content}>
        <div className={`glass-panel ${styles.comingSoonCard}`}>
          <div className={styles.iconWrapper}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          </div>
          <h2>Coming Soon</h2>
          <p>We are currently training our AI interviewer models. Soon, you will be able to practice answering industry-specific questions based on the exact job description you are targeting.</p>
          <div className={styles.featuresList}>
            <div className={styles.featureItem}>
              <span className={styles.bullet}></span>
              <span>Behavioral Question Simulation</span>
            </div>
            <div className={styles.featureItem}>
              <span className={styles.bullet}></span>
              <span>Technical Deep Dives</span>
            </div>
            <div className={styles.featureItem}>
              <span className={styles.bullet}></span>
              <span>Real-time Feedback & Scoring</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
