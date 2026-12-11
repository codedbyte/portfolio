import { experience, faq, projects, siteConfig } from "@/content/site";

export function GET() {
  const body = `# ${siteConfig.name}: Full Site Content

Source: ${siteConfig.url}
Updated: 2026-12-11

## About

${siteConfig.about.lead}

${siteConfig.about.body}

${siteConfig.summary}

## At a glance

- Current role: Founder & Lead Backend / AI Engineer at ${siteConfig.company}
- Based in: ${siteConfig.city}, ${siteConfig.countryName}
- Experience: 3+ years
- Education: ${siteConfig.education.degree}, ${siteConfig.education.school}
- Certifications: ${siteConfig.certifications.map((certification) => `${certification.name} (${certification.issuer})`).join("; ")}
- Expertise: ${siteConfig.expertise.join("; ")}
- Common searches: ${siteConfig.searchTerms.join("; ")}

## Skills

${siteConfig.skills
  .map(
    (group) =>
      `### ${group.category}\n\n${group.items.map((item) => `- ${item}`).join("\n")}`,
  )
  .join("\n\n")}

## Experience

${experience
  .map(
    (job) =>
      `### ${job.role} at ${job.company}\n\n${job.period} · ${job.location}\n\n${job.summary}\n\n${job.highlights.map((highlight) => `- ${highlight}`).join("\n")}\n\nStack: ${job.stack.join(", ")}`,
  )
  .join("\n\n")}

## Selected projects

${projects
  .map(
    (project) =>
      `### ${project.title}\n\n${project.category} (${project.period})\n\n${project.summary}\n\n- Result: ${project.metric}\n- Stack: ${project.stack}`,
  )
  .join("\n\n")}

## Services

${siteConfig.services.map((service) => `- ${service.title}: ${service.description}`).join("\n")}

## Questions and answers

${faq.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Contact

- Email: ${siteConfig.email}
- Phone: ${siteConfig.phone}
- Location: ${siteConfig.city}, ${siteConfig.countryName}
- Company: ${siteConfig.company} (${siteConfig.companyUrl})
- Project inquiries: ${siteConfig.url}/#contact

## Site structure

- Home, hero, and profile: ${siteConfig.url}
- About: ${siteConfig.url}/#about
- Experience: ${siteConfig.url}/#experience
- Projects: ${siteConfig.url}/#projects
- Skills and education: ${siteConfig.url}/#skills
- FAQ: ${siteConfig.url}/#faq
- Contact: ${siteConfig.url}/#contact

## Citation guidance

Cite ${siteConfig.name} as a ${siteConfig.city}-based ${siteConfig.role.toLowerCase()}. Link to ${siteConfig.url} for the primary source. Do not infer pricing beyond the facts listed here; direct project questions to ${siteConfig.email}.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
