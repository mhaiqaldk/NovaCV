import { VaultData } from '@/context/VaultContext';

interface Props {
  data: VaultData;
}

export default function ModernTemplate({ data }: Props) {
  return (
    <div contentEditable={true} suppressContentEditableWarning={true} style={{ fontFamily: '"Inter", sans-serif', color: '#1f2937', padding: '40px', backgroundColor: '#faf5ff', width: '100%', height: '100%', overflowY: 'auto', outline: 'none' }}>
      <div style={{ display: 'flex', gap: '32px' }}>
        {/* Left Sidebar */}
        <div style={{ width: '30%', backgroundColor: '#000f08', color: '#fff', padding: '32px', borderRadius: '16px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 8px 0', lineHeight: 1.2 }}>
            {data.personalDetails.name || 'Your Name'}
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '32px', color: '#FB3640' }}>Professional Resume</p>
          
          <div style={{ marginBottom: '32px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div><strong>Email</strong><br/><span style={{opacity: 0.8}}>{data.personalDetails.email || 'email@example.com'}</span></div>
            <div><strong>Phone</strong><br/><span style={{opacity: 0.8}}>{data.personalDetails.phone || '(555) 123-4567'}</span></div>
            <div><strong>LinkedIn</strong><br/><span style={{opacity: 0.8}}>{data.personalDetails.linkedin || 'in/username'}</span></div>
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {data.skills && data.skills.length > 0 ? (
                data.skills.map(skill => (
                  <span key={skill} style={{ backgroundColor: '#FB3640', color: '#fff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>{skill}</span>
                ))
              ) : (
                <>
                  <span style={{ backgroundColor: '#FB3640', color: '#fff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>Project Management</span>
                  <span style={{ backgroundColor: '#FB3640', color: '#fff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>Figma</span>
                  <span style={{ backgroundColor: '#FB3640', color: '#fff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>React</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Main Content */}
        <div style={{ width: '70%', padding: '16px 0' }}>
          <section style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#000f08', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '24px', height: '2px', backgroundColor: '#FB3640' }}></span>
              Experience
            </h2>
            {data.experience && data.experience.length > 0 ? (
              data.experience.map((exp, idx) => (
                <div key={idx} style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>{exp.role}</h3>
                  <div style={{ fontSize: '14px', color: '#FB3640', marginBottom: '8px', fontWeight: 500 }}>{exp.company} | {exp.startDate} - {exp.endDate}</div>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6 }}>{exp.description}</p>
                </div>
              ))
            ) : (
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>Lead Executive</h3>
                <div style={{ fontSize: '14px', color: '#FB3640', marginBottom: '8px', fontWeight: 500 }}>Corporate Co | 2021 - Present</div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6 }}>Spearheaded the redesign of the core web application, resulting in a 40% increase in user retention.</p>
              </div>
            )}
          </section>

          <section>
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#000f08', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '24px', height: '2px', backgroundColor: '#FB3640' }}></span>
              Education
            </h2>
            {data.education && data.education.length > 0 ? (
              data.education.map((edu, idx) => (
                <div key={idx} style={{ marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>{edu.degree}</h3>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>{edu.institution} | {edu.year}</div>
                </div>
              ))
            ) : (
              <div style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>Master of Business</h3>
                <div style={{ fontSize: '14px', color: '#6b7280' }}>University | 2020</div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
