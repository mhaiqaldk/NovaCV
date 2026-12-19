'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useVault, type VaultData } from '@/context/VaultContext';
import styles from './letters.module.css';

/** A made-up profile so first-time visitors can try the AI in one tap. */
const SAMPLE_PROFILE: VaultData = {
  personalDetails: {
    name: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '',
    linkedin: 'linkedin.com/in/alexrivera-sample',
  },
  experience: [
    {
      id: 'sample-1',
      company: 'Brightline Studio',
      role: 'Frontend Developer',
      startDate: '2023',
      endDate: 'Present',
      description:
        'Built a React and Next.js booking dashboard used by 40+ clinics; cut page load time by 45% and set up the design system.',
    },
    {
      id: 'sample-2',
      company: 'Campus IT Services',
      role: 'Web Developer Intern',
      startDate: '2022',
      endDate: '2023',
      description: 'Rebuilt the student services site for phones and wrote automated tests for the forms.',
    },
  ],
  education: [{ id: 'sample-edu', institution: 'State University', degree: 'BSc Computer Science', year: '2023' }],
  skills: ['React', 'Next.js', 'TypeScript', 'Accessibility', 'Figma', 'Testing'],
};

function vaultIsEmpty(v: VaultData) {
  return !v.personalDetails.name && v.experience.length === 0 && v.skills.length === 0;
}

export default function LettersPage() {
  const { data, updateData } = useVault();
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const empty = vaultIsEmpty(data);
  const canGenerate = !isGenerating && jobTitle.trim() !== '' && company.trim() !== '';

  const loadSample = () => {
    updateData(SAMPLE_PROFILE);
    setSampleLoaded(true);
  };

  const handleGenerate = async () => {
    if (!canGenerate) return;

    const controller = new AbortController();
    abortRef.current = controller;
    setIsGenerating(true);
    setGeneratedLetter('');
    setError('');
    setCopied(false);

    let text = '';
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle, company, jobDescription, vaultData: data }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const result = await response.json().catch(() => null);
        setError(result?.error || 'Something went wrong. Please try again.');
        return;
      }

      // Show the letter word by word as it arrives
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setGeneratedLetter(text);
      }
      if (!text.trim()) setError('The AI sent back an empty letter. Please try again.');
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) {
        setError('Could not reach the AI. Check your connection and try again.');
      }
    } finally {
      setIsGenerating(false);
      abortRef.current = null;
    }
  };

  const stop = () => abortRef.current?.abort();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const waitingForFirstWord = isGenerating && !generatedLetter;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Cover letters, <span className="gradient-text">written for the role</span></h1>
        <p className={styles.subtitle}>Enter the job details below, and our AI will craft a personalized letter using your Master Vault data.</p>
      </header>

      <div className={styles.splitLayout}>
        <div className={`glass-panel ${styles.inputSection}`}>
          {empty ? (
            <div className={styles.notice}>
              <strong>Your Vault is empty.</strong>
              <span>The AI writes from your Vault. Try it with a sample profile, or add your own details first.</span>
              <div className={styles.noticeActions}>
                <button type="button" className="btn-secondary" onClick={loadSample}>Use a sample profile</button>
                <Link href="/vault" className={styles.noticeLink}>Fill my Vault</Link>
              </div>
            </div>
          ) : sampleLoaded ? (
            <p className={styles.noticeSmall}>
              Sample profile loaded (Alex Rivera). <Link href="/vault">Edit it in your Vault</Link>.
            </p>
          ) : null}

          <div className="input-group">
            <label className="input-label" htmlFor="jobTitle">Job Title</label>
            <input
              id="jobTitle"
              type="text"
              value={jobTitle}
              maxLength={120}
              onChange={(e) => setJobTitle(e.target.value)}
              className="input-field"
              placeholder="e.g. Senior Frontend Developer"
            />
          </div>

          <div className="input-group">
            <label className="input-label" htmlFor="company">Company Name</label>
            <input
              id="company"
              type="text"
              value={company}
              maxLength={120}
              onChange={(e) => setCompany(e.target.value)}
              className="input-field"
              placeholder="e.g. Google"
            />
          </div>

          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label" htmlFor="jobDescription">Job Description (Optional)</label>
            <textarea
              id="jobDescription"
              value={jobDescription}
              maxLength={6000}
              onChange={(e) => setJobDescription(e.target.value)}
              className="input-field"
              placeholder="Paste the job description here so the AI can match your skills to their requirements..."
              style={{ height: '100%', resize: 'none', minHeight: '150px' }}
            />
          </div>

          <p className={styles.privacyNote}>
            Your name, email, LinkedIn and work history are sent to an outside AI service, which may keep them. Your phone number isn&apos;t.
          </p>

          {isGenerating ? (
            <button type="button" className="btn-secondary" onClick={stop} style={{ width: '100%', marginTop: '16px' }}>
              Stop writing
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={handleGenerate}
              disabled={!canGenerate}
              style={{ width: '100%', marginTop: '16px', opacity: canGenerate ? 1 : 0.7 }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              {generatedLetter ? 'Write another version' : 'Write my letter'}
            </button>
          )}
        </div>

        <div className={styles.outputSection}>
          {error ? (
            <div className={styles.errorState} role="alert">
              <p>{error}</p>
              <button type="button" className="btn-secondary" onClick={handleGenerate} disabled={!canGenerate}>Try again</button>
            </div>
          ) : waitingForFirstWord ? (
            <div className={styles.generatingState}>
              <div className={styles.spinner}></div>
              <p>Reading your Vault…</p>
              <p style={{ opacity: 0.6, fontSize: '13px' }}>Free AI models can take a few seconds to start</p>
            </div>
          ) : generatedLetter ? (
            <div className={`glass-panel ${styles.editorPanel}`}>
              <div className={styles.editorHeader}>
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {isGenerating ? 'Writing…' : 'Your letter · edit freely'}
                </span>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={copyToClipboard}
                  disabled={isGenerating}
                  style={{ padding: '6px 12px', fontSize: '13px' }}
                >
                  {copied ? 'Copied!' : 'Copy to Clipboard'}
                </button>
              </div>
              <p className={styles.factCheck}>AI can get things wrong. Check every fact before you send this.</p>
              <textarea
                className={styles.letterEditor}
                value={generatedLetter}
                readOnly={isGenerating}
                aria-label="Generated cover letter"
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
