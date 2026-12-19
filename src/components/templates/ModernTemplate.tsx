import { VaultData } from '@/context/VaultContext';
import { joinFilled } from '@/lib/cvContent';

interface Props {
  data: VaultData;
}

// The app's navy and brass, written out because the print copy can't see the app's theme.
const NAVY = '#14213d';
const BRASS = '#c29a4b';
const BRASS_ON_NAVY = '#dcbd7a';
const BRASS_ON_WHITE = '#7d5c20'; // dark enough to read as small text

const sectionTitle = { fontSize: '20px', fontWeight: 700, color: NAVY, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' } as const;
const sectionDash = <span style={{ width: '24px', height: '2px', backgroundColor: BRASS }}></span>;

/** Prints only what is in `data`: an empty field or section is left out. */
export default function ModernTemplate({ data }: Props) {
  const { name, email, phone, linkedin } = data.personalDetails;
  const contact = [['Email', email], ['Phone', phone], ['LinkedIn', linkedin]].filter(([, value]) => value.trim());

  return (
    <div contentEditable={true} suppressContentEditableWarning={true} style={{ fontFamily: 'var(--font-inter, sans-serif), sans-serif', color: '#1f2937', padding: '40px', backgroundColor: '#fff', width: '100%', outline: 'none', overflowWrap: 'anywhere', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>
      <div style={{ display: 'flex', gap: '32px' }}>
        {/* Left Sidebar */}
        <div style={{ width: '30%', flexShrink: 0, backgroundColor: NAVY, color: '#fff', padding: '32px 20px', borderRadius: '16px' }}>
          {name.trim() && (
            <h1 style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 8px 0', lineHeight: 1.2 }}>{name}</h1>
          )}
          <p style={{ fontSize: '14px', marginBottom: '32px', color: BRASS_ON_NAVY }}>Professional Resume</p>

          {contact.length > 0 && (
            <div style={{ marginBottom: '32px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {contact.map(([label, value]) => (
                <div key={label}><strong>{label}</strong><br/><span style={{ opacity: 0.8 }}>{value}</span></div>
              ))}
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '8px', marginBottom: '16px' }}>Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {data.skills.map((skill) => (
                  <span key={skill} style={{ backgroundColor: BRASS_ON_NAVY, color: NAVY, padding: '4px 10px', borderRadius: '4px', fontSize: '12px' }}>{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Main Content */}
        <div style={{ flex: 1, minWidth: 0, padding: '16px 0' }}>
          {data.experience.length > 0 && (
            <section style={{ marginBottom: '32px' }}>
              <h2 style={sectionTitle}>{sectionDash}Experience</h2>
              {data.experience.map((exp, idx) => (
                <div key={idx} style={{ breakInside: 'avoid', marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>{exp.role}</h3>
                  <div style={{ fontSize: '14px', color: BRASS_ON_WHITE, marginBottom: '8px', fontWeight: 500 }}>
                    {joinFilled([exp.company, joinFilled([exp.startDate, exp.endDate], ' - ')], ' | ')}
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2 style={sectionTitle}>{sectionDash}Education</h2>
              {data.education.map((edu, idx) => (
                <div key={idx} style={{ breakInside: 'avoid', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 4px 0' }}>{edu.degree}</h3>
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>{joinFilled([edu.institution, edu.year], ' | ')}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
