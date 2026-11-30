'use client';

import { useState, useRef } from 'react';
import { useVault } from '@/context/VaultContext';
import styles from './resumes.module.css';
import ClassicTemplate from '@/components/templates/ClassicTemplate';
import ModernTemplate from '@/components/templates/ModernTemplate';
import { useReactToPrint } from 'react-to-print';

type TemplateType = 'classic' | 'modern';

export default function ResumesPage() {
  const { data } = useVault();
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('classic');
  const contentRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({ contentRef });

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
          <div className={styles.paper} ref={contentRef}>
            {selectedTemplate === 'classic' && <ClassicTemplate data={data} />}
            {selectedTemplate === 'modern' && <ModernTemplate data={data} />}
          </div>
        </main>
      </div>
    </div>
  );
}
