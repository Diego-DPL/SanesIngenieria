import type { APIRoute } from 'astro';
import { site, areas, faqs } from '../data/site';
import { services, groupById } from '../data/services';

export const GET: APIRoute = () => {
  const out = `# ${site.name} — contenido completo

> ${site.description}

Contacto: ${site.phone} (teléfono y WhatsApp) · ${site.email} · ${site.hours} · ${site.url}
Zona de servicio: ${site.region} — ${areas.join(', ')} y resto de municipios.

${services
  .map(
    (s) => `---

## ${s.name}

URL: ${site.url}/servicios/${s.slug}/
Área: ${groupById(s.circuit).title}
Plazo: ${s.plazo}
Normativa de referencia: ${s.norm.label} — ${s.norm.text}

${s.lead}

### Qué es
${s.what.join('\n\n')}

### Cuándo se necesita
${s.when.map((w) => `- ${w}`).join('\n')}

### Qué incluye
${s.includes.map((w) => `- ${w}`).join('\n')}

### Preguntas frecuentes
${s.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
`,
  )
  .join('\n')}
---

## Preguntas generales

${faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
`;
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
