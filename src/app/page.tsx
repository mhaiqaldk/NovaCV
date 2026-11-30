'use client';

import Link from 'next/link';
import styles from './page.module.css';
import { useVault } from '@/context/VaultContext';

export default function Home() {
  const { data } = useVault();

  // Real progress, read from the Vault on this device
  const sections = [
    !!data.personalDetails.name,
    data.experience.length > 0,
    data.education.length > 0,
    data.skills.length > 0,
  ];
  const filled = sections.filter(Boolean).length;
  const vaultReady = filled === 4;
  const hasSomething = filled > 0;

  const name = data.personalDetails.name || 'Your Name';
  const role = data.experience[0]?.role || 'The job you want next';

  const steps = [
    {
      n: '01',
      title: 'Fill your vault',
      text: 'Your details, jobs, studies and skills, saved once on this device.',
      status: vaultReady ? 'Done' : `${filled} of 4 sections`,
      done: vaultReady,
      href: '/vault',
    },
    {
      n: '02',
      title: 'Pick a template',
      text: 'Two clean layouts that read well for people and hiring software.',
      status: hasSomething ? 'Ready to export' : 'Needs your vault',
      done: false,
      href: '/resumes',
    },
    {
      n: '03',
      title: 'Write a cover letter',
      text: 'Tell it the job. The AI writes a first draft from your vault.',
      status: hasSomething ? 'Ready' : 'Try a sample profile',
      done: false,
      href: '/letters',
    },
  ];

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kicker}>Resume &amp; letter atelier</p>
          <h1 className={styles.headline}>
            Your CV, <em>cut to fit</em> every job.
          </h1>
          <p className={styles.lede}>
            Keep your work history in one vault. NovaCV turns it into a clean CV and a cover letter written for each role.
          </p>
          <div className={styles.actions}>
            <Link href={vaultReady ? '/resumes' : '/vault'} className="btn-primary">
              {vaultReady ? 'Make my CV' : 'Start with your vault'}
            </Link>
            <Link href="/letters" className="btn-secondary">Try a cover letter</Link>
          </div>
        </div>

        {/* Hero object: a CV on top of a cover letter, clipped together */}
        <div className={styles.stack} aria-hidden="true">
          <div className={`${styles.sheet} ${styles.letter}`}>
            <span className={styles.letterDate}>Dear hiring team,</span>
            <span className={styles.line} style={{ width: '92%' }} />
            <span className={styles.line} style={{ width: '86%' }} />
            <span className={styles.line} style={{ width: '90%' }} />
            <span className={styles.line} style={{ width: '60%' }} />
            <span className={styles.signoff}>Kind regards</span>
          </div>
          <div className={`${styles.sheet} ${styles.cv}`}>
            <div className={styles.cvHead}>
              <strong>{name}</strong>
              <span>{role}</span>
            </div>
            <span className={styles.cvRule} />
            <span className={styles.cvLabel}>Experience</span>
            <span className={styles.line} style={{ width: '94%' }} />
            <span className={styles.line} style={{ width: '82%' }} />
            <span className={styles.line} style={{ width: '88%' }} />
            <span className={styles.cvLabel}>Education</span>
            <span className={styles.line} style={{ width: '70%' }} />
            <span className={styles.cvLabel}>Skills</span>
            <div className={styles.chips}>
              <span /><span /><span /><span />
            </div>
          </div>
          <div className={styles.clip} />
        </div>
      </section>

      <section className={styles.steps} aria-label="How it works">
        {steps.map((s) => (
          <Link key={s.n} href={s.href} className={`glass-panel ${styles.step}`}>
            <span className={styles.stepNum}>{s.n}</span>
            <h2 className={styles.stepTitle}>{s.title}</h2>
            <p className={styles.stepText}>{s.text}</p>
            <span className={`${styles.stepStatus} ${s.done ? styles.stepDone : ''}`}>
              {s.done && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              )}
              {s.status}
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
