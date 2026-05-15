import styles from "./page.module.css";
import StatCard from "@/components/StatCard";

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.greeting}>Welcome back, Haiqal 👋</h1>
          <p className={styles.subtitle}>Here is what's happening with your job search today.</p>
        </div>
        <div className={styles.actions}>
          <button className="btn-secondary">Import from LinkedIn</button>
          <button className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Create New CV
          </button>
        </div>
      </header>

      <div className={styles.statsGrid}>
        <StatCard 
          title="Profile Completeness" 
          value="65%" 
          subtitle="Add your latest work experience to reach 80%" 
          progress={65}
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>}
        />
        <StatCard 
          title="Active Resumes" 
          value="3" 
          subtitle="Software Engineer, Project Manager, Minimalist" 
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>}
        />
        <StatCard 
          title="Profile Views" 
          value="12" 
          subtitle="Via your Public Link in the last 7 days" 
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>}
        />
      </div>

      <div className={styles.recentSection}>
        <div className={styles.sectionHeader}>
          <h2>Recent Resumes</h2>
          <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '14px' }}>View All</button>
        </div>
        
        <div className={styles.resumeGrid}>
          <div className={`glass-panel ${styles.resumeCard}`}>
            <div className={styles.resumePreview}></div>
            <div className={styles.resumeInfo}>
              <h4>Tech Startup Application</h4>
              <p>Updated 2 hours ago</p>
            </div>
          </div>
          <div className={`glass-panel ${styles.resumeCard}`}>
            <div className={styles.resumePreview}></div>
            <div className={styles.resumeInfo}>
              <h4>Google SWE Resume</h4>
              <p>Updated 2 days ago</p>
            </div>
          </div>
          <div className={`glass-panel ${styles.resumeCard} ${styles.newCard}`}>
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             <span>Start from scratch</span>
          </div>
        </div>
      </div>
    </div>
  );
}
