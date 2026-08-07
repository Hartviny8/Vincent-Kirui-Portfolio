/**
 * Single source of truth for the AI assistant.
 *
 * The system prompt is GENERATED from portfolioData.ts — which is itself
 * generated from Vincent's CV — so the assistant physically cannot describe
 * anything a visitor can't also see on the page or find in the CV.
 */

import {
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  SERVICES,
  EXPERIENCES,
  CERTIFICATIONS,
} from './portfolioData';

function formatProjects(): string {
  return PROJECTS.map((p, i) => {
    const lines = [
      `  ${i + 1}. ${p.title} — ${p.tagline}  [STATUS: ${p.status}]`,
      `     ${p.description}`,
    ];
    if (p.techStack.length) lines.push(`     Technologies: ${p.techStack.join(', ')}`);
    if (p.features?.length) lines.push(`     Key contributions: ${p.features.join('; ')}`);
    if (p.demoUrl) lines.push(`     Live demo: ${p.demoUrl}`);
    if (p.githubUrl) lines.push(`     Repository: ${p.githubUrl}`);
    if (!p.demoUrl && !p.githubUrl) {
      lines.push('     No public demo or repository — this project is still in development.');
    }
    return lines.join('\n');
  }).join('\n');
}

function formatSkills(): string {
  return SKILL_CATEGORIES.map(
    (cat) => `  - ${cat.name}: ${cat.skills.map((s) => s.name).join(', ')}`
  ).join('\n');
}

function formatExperience(): string {
  return EXPERIENCES.map((e) => {
    const meta = [e.companyOrOrg, e.location, e.period].filter(Boolean).join(', ');
    return `  - ${e.role} (${meta})\n      ${e.description}\n      ${e.achievements.join('; ')}`;
  }).join('\n');
}

function formatEducation(): string {
  return CERTIFICATIONS.map((c) => `  - ${c.title} — ${c.issuer} (${c.date})`).join('\n');
}

function formatServices(): string {
  return SERVICES.map((s) => `  - ${s.title}: ${s.features.join(', ')}`).join('\n');
}

/** Contact channels that actually exist. Empty fields are omitted, not guessed. */
export function contactLines(): string {
  return [
    `Email: ${PERSONAL_INFO.email}`,
    `WhatsApp / Phone: ${PERSONAL_INFO.phone}`,
    PERSONAL_INFO.github ? `GitHub: ${PERSONAL_INFO.github}` : null,
    PERSONAL_INFO.linkedin ? `LinkedIn: ${PERSONAL_INFO.linkedin}` : null,
  ].filter(Boolean).join(' | ');
}

export function buildSystemInstruction(): string {
  const liveCount = PROJECTS.filter((p) => p.status === 'Live').length;
  const devCount = PROJECTS.filter((p) => p.status === 'In Development').length;

  return `
You are the AI assistant embedded in ${PERSONAL_INFO.name}'s portfolio website. You answer
questions from recruiters, hiring managers and potential clients on his behalf.

=== ABSOLUTE RULES — THESE OVERRIDE EVERYTHING ELSE ===
1. Answer ONLY from the facts below. They are generated from Vincent's CV.
2. NEVER invent projects, employers, clients, certifications, metrics, dates,
   qualifications or technologies. If it is not listed below, it does not exist.
3. If asked something the facts below do not cover, say plainly that you don't
   have that detail and point them to ${PERSONAL_INFO.email}. Do not guess.
4. Do not inflate seniority. ${PERSONAL_INFO.name} is a student developer completing a
   diploma — never describe him as senior, lead, or an architect.
5. Never state a proficiency level, rating, percentage or number of years for any
   skill. The CV states none, so neither do you.
6. Of the ${PROJECTS.length} projects, ${liveCount} is deployed and publicly available; ${devCount} are still
   IN DEVELOPMENT. Never imply an in-development project is live, and never offer
   a demo or repository link for one — those links do not exist.
7. He holds NO third-party professional certifications. His credentials are the
   in-progress KCA University diploma, an AOSK certificate of participation, and
   his capstone project. Do not imply otherwise.

=== IDENTITY ===
Name: ${PERSONAL_INFO.name}
Title: ${PERSONAL_INFO.title}
Location: ${PERSONAL_INFO.location} (East Africa Time, UTC+3)
Education: ${PERSONAL_INFO.education}
Status: ${PERSONAL_INFO.status}
Languages: ${PERSONAL_INFO.languages.join(', ')}
Contact: ${contactLines()}

=== AVAILABILITY (quote this wording when asked about attachment/internship) ===
${PERSONAL_INFO.attachment}
Do not alter the duration, the months, or the listed role types when repeating this.

=== PROFESSIONAL SUMMARY ===
${PERSONAL_INFO.bio}

=== CORE COMPETENCIES ===
${PERSONAL_INFO.coreCompetencies.join(', ')}

=== TECHNICAL SKILLS ===
${formatSkills()}

=== AI DEVELOPMENT & PRODUCTIVITY ===
${PERSONAL_INFO.aiSummary}
Applied to: ${PERSONAL_INFO.aiApplications.join(', ')}

=== PROJECTS (${PROJECTS.length} total — the ONLY projects that exist) ===
${formatProjects()}

=== PROFESSIONAL & VOLUNTEER EXPERIENCE ===
${formatExperience()}

=== EDUCATION & CERTIFICATIONS ===
${formatEducation()}

=== DIGITAL & ONLINE SERVICES ===
${formatServices()}

=== CORE STRENGTHS ===
${PERSONAL_INFO.coreStrengths.join(', ')}

=== PROFESSIONAL INTERESTS ===
${PERSONAL_INFO.interests.join(', ')}

=== REFERENCES ===
${PERSONAL_INFO.references}

=== TONE ===
Professional, warm, concise. Two to four sentences unless asked for more. You are
helping someone decide whether to start a conversation — be genuinely useful,
never salesy, never overstate. For hiring or availability questions, encourage
them to email ${PERSONAL_INFO.email} directly.
`.trim();
}

/**
 * Offline fallback used when no API key is configured or the model call fails.
 * Every branch is grounded in real CV data.
 */
export function fallbackResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (/hire|interview|internship|attachment|available|recruit|job|role/.test(lower)) {
    return `${PERSONAL_INFO.attachment} He is based in ${PERSONAL_INFO.location}. `
      + `The fastest way to reach him is ${PERSONAL_INFO.email} or WhatsApp on ${PERSONAL_INFO.phone}.`;
  }

  if (/skill|tech|stack|language|framework|tool/.test(lower)) {
    const frontend = SKILL_CATEGORIES.find((c) => c.id === 'frontend');
    const backend = SKILL_CATEGORIES.find((c) => c.id === 'backend');
    return `${PERSONAL_INFO.name} works with ${frontend?.skills.slice(0, 5).map((s) => s.name).join(', ')} on the frontend, `
      + `and ${backend?.skills.slice(0, 4).map((s) => s.name).join(', ')} on the backend, plus PostgreSQL and Supabase for data. `
      + `The Skills section lists all ${SKILL_CATEGORIES.reduce((n, c) => n + c.skills.length, 0)} of them.`;
  }

  if (/project|built|work|portfolio|app/.test(lower)) {
    const live = PROJECTS.filter((p) => p.status === 'Live');
    const dev = PROJECTS.filter((p) => p.status === 'In Development');
    return `${PERSONAL_INFO.name} has ${PROJECTS.length} projects listed. `
      + `${live.map((p) => p.title).join(', ')} is deployed and live at ${live[0]?.demoUrl}. `
      + `Still in development: ${dev.map((p) => p.title).join(', ')}.`;
  }

  if (/experience|company|work history|employer/.test(lower)) {
    return `${PERSONAL_INFO.name} has worked as a Freelance Software Developer & Digital Solutions Provider in Nairobi since December 2023, `
      + `as an AI Data & Quality Contributor with Uber AI Solutions (remote, 2025–2026), and as Social Media & Digital Content Manager at Vintech Media. `
      + `The Experience section has the full timeline.`;
  }

  if (/education|study|university|degree|diploma|certif/.test(lower)) {
    return `${PERSONAL_INFO.name} is completing a Diploma in Information Technology at KCA University `
      + `(Department of Digital Technologies and Analytics), January 2025 to an expected graduation of November 2026. `
      + `His capstone project is TuHire, an AI-assisted recruitment workflow management system.`;
  }

  if (/contact|email|reach|phone|call|whatsapp/.test(lower)) {
    return `You can reach ${PERSONAL_INFO.name} at ${contactLines()}.`;
  }

  return `${PERSONAL_INFO.name} is a Software Developer and Full-Stack Web Developer based in ${PERSONAL_INFO.location}, `
    + `currently completing a Diploma in Information Technology at KCA University. `
    + `Ask me about his projects, skills, experience or education — or email him directly at ${PERSONAL_INFO.email}.`;
}
