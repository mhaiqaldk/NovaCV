'use client';

import { useState } from 'react';
import { useVault, Experience, Education } from '@/context/VaultContext';
import styles from './vault.module.css';

type Tab = 'personal' | 'experience' | 'education' | 'skills';

export default function VaultPage() {
  const { data, updateData } = useVault();
  const [activeTab, setActiveTab] = useState<Tab>('personal');
  const [newSkill, setNewSkill] = useState('');

  // Experience State
  const [isAddingExp, setIsAddingExp] = useState(false);
  const [newExp, setNewExp] = useState<Experience>({ id: '', company: '', role: '', startDate: '', endDate: '', description: '' });

  // Education State
  const [isAddingEdu, setIsAddingEdu] = useState(false);
  const [newEdu, setNewEdu] = useState<Education>({ id: '', institution: '', degree: '', year: '' });

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateData({
      personalDetails: {
        ...data.personalDetails,
        [e.target.name]: e.target.value
      }
    });
  };

  const addSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newSkill.trim() !== '') {
      e.preventDefault();
      if (!data.skills.includes(newSkill.trim())) {
        updateData({ skills: [...data.skills, newSkill.trim()] });
      }
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    updateData({
      skills: data.skills.filter(s => s !== skillToRemove)
    });
  };

  // --- Experience Handlers ---
  const saveExperience = () => {
    if (!newExp.company || !newExp.role) return;
    const expToAdd = { ...newExp, id: Date.now().toString() };
    updateData({ experience: [...data.experience, expToAdd] });
    setNewExp({ id: '', company: '', role: '', startDate: '', endDate: '', description: '' });
    setIsAddingExp(false);
  };

  const removeExperience = (id: string) => {
    updateData({ experience: data.experience.filter(exp => exp.id !== id) });
  };

  // --- Education Handlers ---
  const saveEducation = () => {
    if (!newEdu.institution || !newEdu.degree) return;
    const eduToAdd = { ...newEdu, id: Date.now().toString() };
    updateData({ education: [...data.education, eduToAdd] });
    setNewEdu({ id: '', institution: '', degree: '', year: '' });
    setIsAddingEdu(false);
  };

  const removeEducation = (id: string) => {
    updateData({ education: data.education.filter(edu => edu.id !== id) });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Your <span className="gradient-text">vault</span></h1>
        <p className={styles.subtitle}>Your CV and cover letters are built from what you save here.</p>
      </header>

      <div className={styles.vaultInterface}>
        <aside className={styles.tabNav}>
          <button className={`${styles.tabBtn} ${activeTab === 'personal' ? styles.active : ''}`} onClick={() => setActiveTab('personal')}>Personal</button>
          <button className={`${styles.tabBtn} ${activeTab === 'experience' ? styles.active : ''}`} onClick={() => setActiveTab('experience')}>Experience</button>
          <button className={`${styles.tabBtn} ${activeTab === 'education' ? styles.active : ''}`} onClick={() => setActiveTab('education')}>Education</button>
          <button className={`${styles.tabBtn} ${activeTab === 'skills' ? styles.active : ''}`} onClick={() => setActiveTab('skills')}>Skills</button>
        </aside>

        <main className={`glass-panel ${styles.tabContent}`}>
          {activeTab === 'personal' && (
            <div className={styles.formSection}>
              <h2>Personal Details</h2>
              <div className={styles.formGrid}>
                <div className="input-group">
                  <label className="input-label" htmlFor="vault-full-name">Full Name</label>
                  <input id="vault-full-name" type="text" name="name" value={data.personalDetails.name} onChange={handlePersonalChange} className="input-field" placeholder="e.g. John Doe" />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="vault-email-address">Email Address</label>
                  <input id="vault-email-address" type="email" name="email" value={data.personalDetails.email} onChange={handlePersonalChange} className="input-field" placeholder="e.g. john@example.com" />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="vault-phone-number">Phone Number</label>
                  <input id="vault-phone-number" type="tel" name="phone" value={data.personalDetails.phone} onChange={handlePersonalChange} className="input-field" placeholder="e.g. +1 234 567 890" />
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="vault-linkedin-url">LinkedIn URL</label>
                  <input id="vault-linkedin-url" type="url" name="linkedin" value={data.personalDetails.linkedin} onChange={handlePersonalChange} className="input-field" placeholder="e.g. linkedin.com/in/johndoe" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className={styles.formSection}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2>Experience</h2>
                {!isAddingExp && <button className="btn-primary" onClick={() => setIsAddingExp(true)}>Add Experience</button>}
              </div>

              {isAddingExp && (
                <div className={styles.inlineForm}>
                  <div className={styles.formGrid}>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-job-title">Job Title</label>
                      <input id="vault-job-title" type="text" className="input-field" placeholder="e.g. Senior Developer" value={newExp.role} onChange={(e) => setNewExp({...newExp, role: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-company">Company</label>
                      <input id="vault-company" type="text" className="input-field" placeholder="e.g. Tech Corp" value={newExp.company} onChange={(e) => setNewExp({...newExp, company: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-start-date">Start Date</label>
                      <input id="vault-start-date" type="text" className="input-field" placeholder="e.g. Jan 2020" value={newExp.startDate} onChange={(e) => setNewExp({...newExp, startDate: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-end-date">End Date</label>
                      <input id="vault-end-date" type="text" className="input-field" placeholder="e.g. Present" value={newExp.endDate} onChange={(e) => setNewExp({...newExp, endDate: e.target.value})} />
                    </div>
                  </div>
                  <div className="input-group" style={{ marginTop: '16px' }}>
                    <label className="input-label" htmlFor="vault-description-bullet-points">Description / Bullet Points</label>
                    <textarea id="vault-description-bullet-points" className="input-field" rows={4} placeholder="Describe your achievements..." value={newExp.description} onChange={(e) => setNewExp({...newExp, description: e.target.value})} />
                  </div>
                  <div className={styles.formActions}>
                    <button className="btn-secondary" onClick={() => setIsAddingExp(false)}>Cancel</button>
                    <button className="btn-primary" onClick={saveExperience}>Save Experience</button>
                  </div>
                </div>
              )}
              
              {!isAddingExp && data.experience.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>You haven't added any work experience yet.</p>
                </div>
              ) : (
                <div className={styles.itemList}>
                  {data.experience.map(exp => (
                    <div key={exp.id} className={styles.itemCard}>
                      <div className={styles.itemHeader}>
                        <div>
                          <h3 className={styles.itemTitle}>{exp.role}</h3>
                          <p className={styles.itemSubtitle}>{exp.company} | {exp.startDate} - {exp.endDate}</p>
                        </div>
                        <button className={styles.removeBtn} onClick={() => removeExperience(exp.id)}>Remove</button>
                      </div>
                      <p className={styles.itemDesc}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'education' && (
            <div className={styles.formSection}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2>Education</h2>
                {!isAddingEdu && <button className="btn-primary" onClick={() => setIsAddingEdu(true)}>Add Education</button>}
              </div>

              {isAddingEdu && (
                <div className={styles.inlineForm}>
                  <div className={styles.formGrid}>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-degree">Degree</label>
                      <input id="vault-degree" type="text" className="input-field" placeholder="e.g. B.S. Computer Science" value={newEdu.degree} onChange={(e) => setNewEdu({...newEdu, degree: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-institution">Institution</label>
                      <input id="vault-institution" type="text" className="input-field" placeholder="e.g. University of Excellence" value={newEdu.institution} onChange={(e) => setNewEdu({...newEdu, institution: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="vault-graduation-year">Graduation Year</label>
                      <input id="vault-graduation-year" type="text" className="input-field" placeholder="e.g. 2024" value={newEdu.year} onChange={(e) => setNewEdu({...newEdu, year: e.target.value})} />
                    </div>
                  </div>
                  <div className={styles.formActions}>
                    <button className="btn-secondary" onClick={() => setIsAddingEdu(false)}>Cancel</button>
                    <button className="btn-primary" onClick={saveEducation}>Save Education</button>
                  </div>
                </div>
              )}
              
              {!isAddingEdu && data.education.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>You haven't added any education yet.</p>
                </div>
              ) : (
                <div className={styles.itemList}>
                  {data.education.map(edu => (
                    <div key={edu.id} className={styles.itemCard}>
                      <div className={styles.itemHeader}>
                        <div>
                          <h3 className={styles.itemTitle}>{edu.degree}</h3>
                          <p className={styles.itemSubtitle}>{edu.institution} | {edu.year}</p>
                        </div>
                        <button className={styles.removeBtn} onClick={() => removeEducation(edu.id)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className={styles.formSection}>
              <h2>Skills</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '16px', fontSize: '14px' }}>Type a skill and press Enter to add it.</p>
              
              <div className="input-group">
                <input 
                  type="text" 
                  value={newSkill} 
                  onChange={(e) => setNewSkill(e.target.value)} 
                  onKeyDown={addSkill} 
                  className="input-field" 
                  placeholder="e.g. React, Project Management, Python" 
                  aria-label="Add a skill"
                />
              </div>

              <div className={styles.skillsContainer}>
                {data.skills.map((skill) => (
                  <div key={skill} className={styles.skillTag}>
                    {skill}
                    <button className={styles.removeSkill} aria-label={`Remove ${skill}`} onClick={() => removeSkill(skill)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
