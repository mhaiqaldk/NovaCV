import type { VaultData } from '@/context/VaultContext';

/** Shown only while the whole vault is empty, so a first visitor can see what a template looks like. */
const SAMPLE_CV: VaultData = {
  personalDetails: {
    name: 'Your Name',
    email: 'email@example.com',
    phone: '(555) 123-4567',
    linkedin: 'linkedin.com/in/username',
  },
  experience: [
    {
      id: 'sample',
      company: 'Example Company',
      role: 'Project Manager',
      startDate: 'Jan 2020',
      endDate: 'Present',
      description: 'A sentence or two about what you did and what changed because of it.',
    },
  ],
  education: [{ id: 'sample', institution: 'Example University', degree: 'Your Degree', year: '2019' }],
  skills: ['Planning', 'Teamwork', 'Public Speaking'],
};

export function isVaultBlank(v: VaultData): boolean {
  return (
    Object.values(v.personalDetails).every((x) => !x.trim()) &&
    v.experience.length === 0 &&
    v.education.length === 0 &&
    v.skills.length === 0
  );
}

/** What a template should print: the sample for a blank vault, otherwise only what the person typed. */
export function cvContent(v: VaultData): VaultData {
  return isVaultBlank(v) ? SAMPLE_CV : v;
}

/** Join the parts that are filled in, so an empty one leaves no stray separator ("2020 -"). */
export function joinFilled(parts: string[], separator: string): string {
  return parts.filter((p) => p.trim()).join(separator);
}
