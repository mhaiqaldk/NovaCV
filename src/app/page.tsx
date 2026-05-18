'use client';

import styles from "./page.module.css";
import StatCard from "@/components/StatCard";
import { useVault } from '@/context/VaultContext';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { data } = useVault();
  const router = useRouter();

  // Calculate completeness
  let score = 0;
  if (data.personalDetails.name) score += 25;
  if (data.experience.length > 0) score += 35;
  if (data.education.length > 0) score += 25;
  if (data.skills.length > 0) score += 15;

  const completeness = score;
  const activeResumesCount = (data.experience.length > 0 || data.education.length > 0) ? 2 : 0; // We have 2 templates
  const userName = data.personalDetails.name ? data.personalDetails.name.split(' ')[0] : 'Guest';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.greeting}>Welcome back, {userName} 👋</h1>
          <p className={styles.subtitle}>Here is what's happening with your job search today.</p>
        </div>
        <div className={styles.actions}>
          <button className="btn-secondary" onClick={() => alert('LinkedIn Import coming soon!')}>Import from LinkedIn</button>
          <button className="btn-primary" onClick={() => router.push('/resumes')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Create New CV
          </button>
        </div>
      </header>

      <div className={styles.statsGrid}>
        <StatCard 
          title="Profile Completeness" 
          value={`${completeness}%`} 
          subtitle={completeness === 100 ? "Your profile is fully complete!" : "Add more vault data to reach 100%"} 
          progress={completeness}
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>}
        />
        <StatCard 
          title="Active Resumes" 
          value={activeResumesCount.toString()} 
          subtitle="Available templates ready to export" 
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>}
        />
        <StatCard 
          title="Profile Views" 
          value="0" 
          subtitle="Via your Public Link in the last 7 days" 
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>}
        />
      </div>

      <div className={styles.recentSection}>
        <div className={styles.sectionHeader}>
          <h2>Recent Resumes</h2>
          <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '14px' }} onClick={() => router.push('/resumes')}>View All</button>
        </div>
        
        <div className={styles.resumeGrid}>
          <div className={`glass-panel ${styles.resumeCard}`} onClick={() => router.push('/resumes')} style={{ cursor: 'pointer' }}>
            <div className={styles.resumePreview}>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ width: '80%', height: '8px', background: 'var(--border-color)', borderRadius: '4px' }}></div>
                <div style={{ width: '60%', height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}></div>
                <div style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px', marginTop: '12px' }}></div>
                <div style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}></div>
              </div>
            </div>
            <div className={styles.resumeInfo}>
              <h4>The McKinsey Standard</h4>
              <p>Generated dynamically</p>
            </div>
          </div>
          <div className={`glass-panel ${styles.resumeCard}`} onClick={() => router.push('/resumes')} style={{ cursor: 'pointer' }}>
            <div className={styles.resumePreview}>
              <div style={{ display: 'flex', height: '100%' }}>
                <div style={{ width: '30%', height: '100%', background: 'var(--accent-color)' }}></div>
                <div style={{ width: '70%', height: '100%', padding: '12px' }}>
                  <div style={{ width: '80%', height: '4px', background: 'var(--border-color)', borderRadius: '2px', marginBottom: '8px' }}></div>
                  <div style={{ width: '100%', height: '4px', background: 'var(--border-color)', borderRadius: '2px' }}></div>
                </div>
              </div>
            </div>
            <div className={styles.resumeInfo}>
              <h4>Modern Minimalist</h4>
              <p>Generated dynamically</p>
            </div>
          </div>
          <div className={`glass-panel ${styles.resumeCard} ${styles.newCard}`} onClick={() => router.push('/resumes')} style={{ cursor: 'pointer' }}>
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             <span>Start from scratch</span>
          </div>
        </div>
      </div>
    </div>
  );
}
