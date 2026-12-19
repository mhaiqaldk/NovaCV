import { VaultData } from '@/context/VaultContext';
import { joinFilled } from '@/lib/cvContent';

interface Props {
  data: VaultData;
}

const sectionTitle = { fontSize: '18px', textTransform: 'uppercase', borderBottom: '1px solid #ccc', paddingBottom: '4px', marginBottom: '16px' } as const;

/** Prints only what is in `data`: an empty field or section is left out. */
export default function ClassicTemplate({ data }: Props) {
  const { name, email, phone, linkedin } = data.personalDetails;
  const contact = [email, phone, linkedin].filter((x) => x.trim());

  return (
    <div contentEditable={true} suppressContentEditableWarning={true} style={{ fontFamily: 'Georgia, serif', color: '#333', lineHeight: 1.6, padding: '40px', backgroundColor: '#fff', width: '100%', outline: 'none', overflowWrap: 'anywhere', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' }}>
      <header style={{ borderBottom: '2px solid #333', paddingBottom: '16px', marginBottom: '24px', textAlign: 'center' }}>
        {name.trim() && (
          <h1 style={{ fontSize: '32px', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '2px' }}>{name}</h1>
        )}
        <div style={{ fontSize: '14px', color: '#555', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          {contact.flatMap((item, i) => [
            i > 0 && <span key={`dot-${i}`}>•</span>,
            <span key={i}>{item}</span>,
          ])}
        </div>
      </header>

      {data.experience.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={sectionTitle}>Professional Experience</h2>
          {data.experience.map((exp, idx) => (
            <div key={idx} style={{ breakInside: 'avoid', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', fontWeight: 'bold' }}>
                <span>{exp.company}</span>
                <span>{joinFilled([exp.startDate, exp.endDate], ' - ')}</span>
              </div>
              <div style={{ fontStyle: 'italic', marginBottom: '8px' }}>{exp.role}</div>
              <p style={{ margin: 0, fontSize: '14px', whiteSpace: 'pre-line' }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={sectionTitle}>Education</h2>
          {data.education.map((edu, idx) => (
            <div key={idx} style={{ breakInside: 'avoid', display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '8px' }}>
              <div>
                <strong>{edu.institution}</strong>
                <div>{edu.degree}</div>
              </div>
              <div>{edu.year}</div>
            </div>
          ))}
        </section>
      )}

      {data.skills.length > 0 && (
        <section>
          <h2 style={sectionTitle}>Skills</h2>
          <div style={{ fontSize: '14px' }}>{data.skills.join(', ')}</div>
        </section>
      )}
    </div>
  );
}
