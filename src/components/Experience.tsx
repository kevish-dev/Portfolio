const roles = [
  {
    company: 'SortMyPrep',
    role: 'AI intern · May – Jul 2026',
    work: 'I worked on extracting questions, diagrams and solutions from academic documents, then checked the output against the original pages.',
  },
  {
    company: 'Kixar',
    role: 'Full-stack intern · Oct – Nov 2025',
    work: 'I built coupon and partial payment flows for a sports booking platform, including how discounts apply when someone pays in installments.',
  },
  {
    company: 'Independent',
    role: 'Freelance software engineer',
    work: 'I design and maintain booking systems, payment integrations and internal tools for travel and mentorship businesses.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="rows">
      <h2>Experience</h2>
      {roles.map(({ company, role, work }) => (
        <article key={company} className="row">
          <div><h3>{company}</h3><small>{role}</small></div>
          <p>{work}</p>
        </article>
      ))}
    </section>
  )
}
