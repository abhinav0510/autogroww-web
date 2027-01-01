/**
 * /llms.txt: a plain-text summary of the business for AI assistants,
 * generated from the same content the site shows so the two never drift apart.
 */
import { CALLING, FAQS, PROCESS, PROJECTS, SERVICES, SITE, SOLUTIONS } from "@/lib/site";

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.summary}`,
    "",
    `- Website: ${SITE.url}`,
    `- Contact: ${SITE.url}/contact`,
    `- Email: ${SITE.contactEmail}`,
    `- Location: ${SITE.location}`,
    `- Typical reply time: ${SITE.replyTime}`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Automations we build",
    ...SOLUTIONS.map((s) => `- ${s.title} (${s.tag}): ${s.body}`),
    "",
    "## AI calling",
    ...CALLING.products.map((p) => `- ${p.title}: ${p.body} ${p.points.join("; ")}.`),
    `- Proposals shaped to a budget, or a call with the team: ${SITE.url}/#calling`,
    "",
    "## Delivered work",
    ...PROJECTS.flatMap((p) => [
      `### ${p.title} (${p.sector})`,
      p.summary,
      `${p.listTitles?.[0] ?? "Software built"}: ${p.software.join("; ")}.`,
      `${p.listTitles?.[1] ?? "Automations delivered"}: ${p.automations.join("; ")}.`,
      "",
    ]),
    "## How we work",
    ...PROCESS.map((p, i) => `${i + 1}. ${p.step} (${p.time}): ${p.body}`),
    "",
    "## Frequently asked questions",
    ...FAQS.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
