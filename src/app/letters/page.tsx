'use client';

import { useState } from 'react';
import { useVault } from '@/context/VaultContext';
import styles from './letters.module.css';

export default function LettersPage() {
  const { data } = useVault();
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!jobTitle || !company) return;
    
    setIsGenerating(true);
    setGeneratedLetter('');
    setCopied(false);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle,
          company,
          jobDescription,
          vaultData: data
        })
      });

      const result = await response.json();
      if (result.letter) {
        setGeneratedLetter(result.letter);
      } else {
        setGeneratedLetter('Error generating letter.');
      }
    } catch (e) {
      setGeneratedLetter('Failed to connect to the AI engine.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>AI Cover Letter <span className="gradient-text">Magic</span></h1>
        <p className={styles.subtitle}>Enter the job details below, and our AI will craft a personalized letter using your Master Vault data.</p>
      </header>

      <div className={styles.splitLayout}>
        <div className={`glass-panel ${styles.inputSection}`}>
          <div className="input-group">
            <label className="input-label">Job Title</label>
            <input 
              type="text" 
              value={jobTitle} 
              onChange={(e) => setJobTitle(e.target.value)} 
              className="input-field" 
              placeholder="e.g. Senior Frontend Developer" 
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Company Name</label>
            <input 
              type="text" 
              value={company} 
              onChange={(e) => setCompany(e.target.value)} 
              className="input-field" 
              placeholder="e.g. Google" 
            />
          </div>

          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Job Description (Optional)</label>
            <textarea 
              value={jobDescription} 
              onChange={(e) => setJobDescription(e.target.value)} 
              className="input-field" 
              placeholder="Paste the job description here so the AI can match your skills to their requirements..."
              style={{ height: '100%', resize: 'none', minHeight: '150px' }}
            />
          </div>

          <button 
            className="btn-primary" 
            onClick={handleGenerate} 
            disabled={isGenerating || !jobTitle || !company}
            style={{ width: '100%', marginTop: '16px', opacity: (isGenerating || !jobTitle || !company) ? 0.7 : 1 }}
          >
            {isGenerating ? (
              <span className={styles.loadingPulse}>Generating Letter...</span>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                Generate Magic Letter
              </>
            )}
          </button>
        </div>

        <div className={styles.outputSection}>
          {isGenerating ? (
            <div className={styles.generatingState}>
              <div className={styles.spinner}></div>
              <p>Analyzing your Vault Data...</p>
              <p style={{ opacity: 0.5, fontSize: '13px' }}>Matching skills with {company}</p>
            </div>
          ) : generatedLetter ? (
            <div className={`glass-panel ${styles.editorPanel}`}>
              <div className={styles.editorHeader}>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>Generated Letter</span>
                <button className="btn-secondary" onClick={copyToClipboard} style={{ padding: '6px 12px', fontSize: '13px' }}>
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </div>
              <textarea 
                className={styles.letterEditor} 
                value={generatedLetter} 
                onChange={(e) => setGeneratedLetter(e.target.value)}
              />
            </div>
          ) : (
            <div className={styles.emptyState}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--border-color)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              <p>Your AI-generated letter will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
