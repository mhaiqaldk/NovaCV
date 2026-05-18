import { VaultData } from '@/context/VaultContext';

interface Props {
  data: VaultData;
}

export default function ClassicTemplate({ data }: Props) {
  return (
    <div contentEditable={true} suppressContentEditableWarning={true} style={{ fontFamily: 'Georgia, serif', color: '#333', lineHeight: 1.6, padding: '40px', backgroundColor: '#fff', width: '100%', height: '100%', overflowY: 'auto', outline: 'none' }}>
      <header style={{ borderBottom: '2px solid #333', paddingBottom: '16px', marginBottom: '24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '2px' }}>
          {data.personalDetails.name || 'Your Name'}
        </h1>
        <div style={{ fontSize: '14px', color: '#555', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <span>{data.personalDetails.email || 'email@example.com'}</span>
          <span>•</span>
          <span>{data.personalDetails.phone || '(555) 123-4567'}</span>
          <span>•</span>
          <span>{data.personalDetails.linkedin || 'linkedin.com/in/username'}</span>
        </div>
      </header>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '4px', marginBottom: '16px' }}>Professional Experience</h2>
        {data.experience && data.experience.length > 0 ? (
          data.experience.map((exp, idx) => (
            <div key={idx} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>{exp.company}</span>
                <span>{exp.startDate} - {exp.endDate}</span>
              </div>
              <div style={{ fontStyle: 'italic', marginBottom: '8px' }}>{exp.role}</div>
              <p style={{ margin: 0, fontSize: '14px' }}>{exp.description}</p>
            </div>
          ))
        ) : (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>Example Company</span>
              <span>Jan 2020 - Present</span>
            </div>
            <div style={{ fontStyle: 'italic', marginBottom: '8px' }}>Senior Executive</div>
            <p style={{ margin: 0, fontSize: '14px' }}>Led a cross-functional team to deliver enterprise solutions resulting in 30% revenue growth.</p>
          </div>
        )}
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '4px', marginBottom: '16px' }}>Education</h2>
        {data.education && data.education.length > 0 ? (
          data.education.map((edu, idx) => (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div>
                <strong>{edu.institution}</strong>
                <div>{edu.degree}</div>
              </div>
              <div>{edu.year}</div>
            </div>
          ))
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div>
              <strong>University of Excellence</strong>
              <div>Master of Business Administration</div>
            </div>
            <div>2019</div>
          </div>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '4px', marginBottom: '16px' }}>Skills</h2>
        <div style={{ fontSize: '14px' }}>
          {data.skills && data.skills.length > 0 
            ? data.skills.join(', ')
            : 'Strategic Planning, Team Leadership, Project Management, Financial Analysis, Public Speaking'}
        </div>
      </section>
    </div>
  );
}
