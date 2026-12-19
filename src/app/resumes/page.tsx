'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useVault } from '@/context/VaultContext';
import styles from './resumes.module.css';
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import { useReactToPrint } from 'react-to-print';
import { cvContent, isVaultBlank } from '@/lib/cvContent';
import { inter } from '@/lib/fonts';

type TemplateType = 'classic' | 'modern';

/** The preview is a real A4-wide page (794px), shrunk to fit the screen. */
const PAGE_WIDTH = 794;

export default function ResumesPage() {
  const { data } = useVault();
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('classic');
  const contentRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ contentRef });
  const cv = cvContent(data);

  // How much to shrink the page. It goes on a wrapper outside contentRef, so the PDF stays full size.
  const fitRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const box = fitRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / PAGE_WIDTH)));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Pick a <span className="gradient-text">template</span></h1>
        <p className={styles.subtitle}>Choose an industry-standard template to instantly generate a resume from your Master Vault.</p>
      </header>

      <div className={styles.engineLayout}>
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Templates</h2>

          <div className={styles.templateList}>
          <button 
            className={`${styles.templateBtn} ${selectedTemplate === 'classic' ? styles.active : ''}`}
            onClick={() => setSelectedTemplate('classic')}
          >
            <div className={styles.templatePreview}>
              <div style={{ width: '100%', height: '10px', backgroundColor: '#e5e7eb', marginBottom: '8px' }}></div>
              <div style={{ width: '60%', height: '4px', backgroundColor: '#e5e7eb', marginBottom: '16px' }}></div>
              <div style={{ width: '100%', height: '4px', backgroundColor: '#e5e7eb', marginBottom: '4px' }}></div>
              <div style={{ width: '100%', height: '4px', backgroundColor: '#e5e7eb', marginBottom: '4px' }}></div>
              <div style={{ width: '80%', height: '4px', backgroundColor: '#e5e7eb' }}></div>
            </div>
            <span>The McKinsey Standard<br/><span style={{fontSize: '11px', color: 'var(--text-muted)', fontWeight: 'normal'}}>Classic / ATS-Friendly</span></span>
          </button>

          <button 
            className={`${styles.templateBtn} ${selectedTemplate === 'modern' ? styles.active : ''}`}
            onClick={() => setSelectedTemplate('modern')}
          >
            <div className={styles.templatePreview} style={{ display: 'flex', gap: '4px' }}>
              <div style={{ width: '30%', height: '100%', backgroundColor: 'var(--accent-color)' }}></div>
              <div style={{ width: '70%', height: '100%', paddingTop: '8px' }}>
                <div style={{ width: '60%', height: '4px', backgroundColor: '#e5e7eb', marginBottom: '8px' }}></div>
                <div style={{ width: '100%', height: '4px', backgroundColor: '#e5e7eb', marginBottom: '4px' }}></div>
                <div style={{ width: '80%', height: '4px', backgroundColor: '#e5e7eb' }}></div>
              </div>
            </div>
            <span>Modern Minimalist<br/><span style={{fontSize: '11px', color: 'var(--text-muted)', fontWeight: 'normal'}}>Creative / Two-Column</span></span>
          </button>
          </div>

          <div className={styles.actionSection}>
            <button className="btn-primary" style={{ width: '100%' }} onClick={() => handlePrint()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Export as PDF
            </button>
          </div>
        </aside>

        <main className={styles.previewArea}>
          {isVaultBlank(data) && (
            <p className={styles.sampleNote}>
              This is sample text. <Link href="/vault">Fill your vault</Link> to see your own CV.
            </p>
          )}
          <div className={styles.fit} ref={fitRef}>
            <div style={{ zoom: scale }}>
              {/* The print copy lives outside <html>'s classes, so the CV font is set here too */}
              <div className={`${styles.paper} ${inter.variable}`} ref={contentRef}>
                {selectedTemplate === 'classic' && <ClassicTemplate data={cv} />}
                {selectedTemplate === 'modern' && <ModernTemplate data={cv} />}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
