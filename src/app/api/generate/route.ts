import { NextResponse } from 'next/server';
import { VaultData } from '@/context/VaultContext';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { jobTitle, company, jobDescription, vaultData } = body as {
      jobTitle: string;
      company: string;
      jobDescription: string;
      vaultData: VaultData;
    };

    // TODO: Integrate real LLM API (OpenAI/Gemini) here.
    // Example:
    // const response = await openai.createCompletion({
    //   prompt: `Write a cover letter for ${jobTitle} at ${company} using this data: ${JSON.stringify(vaultData)}...`,
    // });

    // --- MOCK AI DELAY ---
    // Simulate a 3-second network call to an LLM
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // --- MOCK AI GENERATION ---
    const userName = vaultData?.personalDetails?.name || '[Your Name]';
    const email = vaultData?.personalDetails?.email || '[Your Email]';
    const topSkill = vaultData?.skills?.[0] || 'problem-solving';
    const recentJob = vaultData?.experience?.[0]?.company || 'my previous role';

    const generatedLetter = `Dear Hiring Manager at ${company || '[Company Name]'},

I am writing to express my strong interest in the ${jobTitle || '[Job Title]'} position. With my background in ${topSkill} and my proven track record of delivering results at ${recentJob}, I am confident that I would be a valuable addition to your team.

Throughout my career, I have consistently demonstrated a passion for excellence and a commitment to continuous learning. My professional experiences, as detailed in my resume, align perfectly with the requirements outlined in the job description for this role.

I am particularly drawn to ${company || '[Company]'} because of your innovative approach and dedication to industry leadership. I am eager to bring my expertise to your organization and contribute to your ongoing success.

Thank you for considering my application. I look forward to the possibility of discussing how my skills and experiences align with the needs of your team.

Sincerely,

${userName}
${email}
`;

    return NextResponse.json({ letter: generatedLetter });
  } catch (error) {
    console.error('Error generating letter:', error);
    return NextResponse.json({ error: 'Failed to generate letter' }, { status: 500 });
  }
}
