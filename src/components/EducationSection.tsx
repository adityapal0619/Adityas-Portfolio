import FadeIn from './FadeIn';

const EDUCATION = [
  {
    degree: 'B.Tech',
    year: '2026',
    institution: 'Satyasai Engineering College (SSEC)',
    score: '80%',
  },
  {
    degree: '+2 (CHSE)',
    year: '2022',
    institution: 'CHSE',
    score: '77%',
  },
];

const EXPERIENCE = [
  {
    role: 'Data Analyst Intern',
    company: 'Data Gyan, Bangalore',
    period: '23rd October 2024 – 27th February 2025',
    responsibilities: [
      'Communicated with clients to understand business requirements related to data.',
      'Analyzed raw data, drew conclusions, and developed recommendations.',
      'Wrote SQL scripts to manipulate data for data loads and extracts.',
      'MS Excel: Gathered data into Excel sheets for each category from internal and external sources for cleaning and preparation before analysis.',
      'MS SQL: Imported categorized data into the database server and transformed it into a consolidated master dataset using SQL queries.',
      'Tableau: Developed appropriate visualizations for business optimization decisions.',
      'Data Governance: Understanding frameworks, data ownership, data stewardship, and regulatory alignment.',
      'Data Catalog Management: Metadata management, business glossary creation, and data lineage concepts.',
      'Data Quality Using SQL: Writing SQL queries for validation checks, data profiling, reconciliation, and data cleansing.',
      'Collibra (Training Completed): Hands-on knowledge of Data Governance workflows, data stewardship concepts, asset onboarding, policy management, and Data Catalog management.',
    ],
    tools: ['SQL', 'MS Excel', 'Tableau', 'Google Sheets', 'Collibra', 'GPT', 'PPT'],
  },
];

const EducationSection = () => {
  return (
    <section
      id="education"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20"
    >
      {/* Education Heading */}
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Education
        </h2>
      </FadeIn>

      {/* Education Cards */}
      <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-6 mb-24 sm:mb-28 md:mb-32">
        {EDUCATION.map((edu, i) => (
          <FadeIn key={edu.degree} delay={i * 0.15} y={30}>
            <div className="flex flex-col gap-4 rounded-[28px] sm:rounded-[32px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-8 transition-all duration-300 hover:border-[#D7E2EA]/50 hover:-translate-y-1">
              <div className="flex items-start justify-between">
                <span
                  className="font-black text-[#D7E2EA] leading-none"
                  style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}
                >
                  {edu.score}
                </span>
                <span className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  {edu.year}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
                >
                  {edu.degree}
                </h3>
                <p className="text-sm text-[#D7E2EA]/50 uppercase tracking-wider">
                  {edu.institution}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Experience Heading */}
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(2rem, 8vw, 120px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      {/* Experience Card */}
      {EXPERIENCE.map((exp, i) => (
        <FadeIn key={i} delay={0.1} y={30}>
          <div className="mx-auto max-w-5xl rounded-[32px] sm:rounded-[40px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-8 md:p-10 hover:border-[#D7E2EA]/40 transition-all duration-300">
            {/* Role + Company */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
              <div className="flex flex-col gap-1">
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2rem)' }}
                >
                  {exp.role}
                </h3>
                <p className="text-sm text-[#D7E2EA]/60 uppercase tracking-wider">{exp.company}</p>
              </div>
              <span className="shrink-0 rounded-full border border-[#D7E2EA]/20 px-4 py-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60 self-start">
                {exp.period}
              </span>
            </div>

            {/* Tools */}
            <div className="flex flex-wrap gap-2 mb-8">
              {exp.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/[0.03] px-3 py-1 text-sm text-[#D7E2EA]/80 hover:border-[#D7E2EA]/40 hover:text-[#D7E2EA] transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Responsibilities */}
            <ul className="flex flex-col gap-3">
              {exp.responsibilities.map((resp, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="mt-1.5 shrink-0 h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/40" />
                  <p className="text-[#D7E2EA]/60 font-light leading-relaxed" style={{ fontSize: 'clamp(0.8rem, 1.4vw, 1rem)' }}>
                    {resp}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      ))}
    </section>
  );
};

export default EducationSection;
