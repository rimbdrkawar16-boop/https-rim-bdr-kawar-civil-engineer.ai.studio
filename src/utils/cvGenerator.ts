import { AMBITIONS, EDUCATION, PROFILE, SERVICES, SKILLS } from '../data/portfolioData';

export function buildCvHtml(): string {
  const skillsHtml = SKILLS.map(
    (s) =>
      `<li><strong>${s.name}</strong> — ${s.discipline} (${s.tools.join(', ')})</li>`
  ).join('\n');

  const educationHtml = EDUCATION.map(
    (e) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${e.degree}</strong>
          <span>${e.period}</span>
        </div>
        <div class="sub">${e.institution}</div>
        <p>${e.focus}</p>
      </div>`
  ).join('\n');

  const ambitionsHtml = AMBITIONS.map(
    (a) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${a.title}</strong>
          <span>Focus ${a.index}</span>
        </div>
        <p>${a.text}</p>
      </div>`
  ).join('\n');

  const servicesHtml = SERVICES.map((s) => `<span>${s.title}</span>`).join(' · ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Curriculum Vitae</title>
  <style>
    @page { size: A4; margin: 18mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111;
      background: #fff;
      line-height: 1.5;
      max-width: 780px;
      margin: 0 auto;
      padding: 36px 28px;
    }
    header {
      border-bottom: 1.5px solid #111;
      padding-bottom: 18px;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      flex-wrap: wrap;
    }
    h1 { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
    .role { font-size: 13px; color: #555; margin-top: 2px; }
    .contact { font-size: 12px; color: #333; text-align: right; line-height: 1.7; }
    section { margin-bottom: 22px; }
    h2 {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #555;
      border-bottom: 1px solid #ddd;
      padding-bottom: 6px;
      margin-bottom: 12px;
    }
    p { font-size: 12.5px; color: #222; }
    .entry { margin-bottom: 12px; }
    .entry-head { display: flex; justify-content: space-between; font-size: 13px; gap: 12px; }
    .entry-head span { font-size: 11.5px; color: #555; white-space: nowrap; }
    .sub { font-size: 12px; color: #555; margin: 2px 0 4px; }
    ul { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; font-size: 12px; }
    .services-line { font-size: 12.5px; color: #222; }
    .print-bar {
      margin-bottom: 24px;
      padding-bottom: 12px;
      border-bottom: 1px dashed #ccc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: #666;
    }
    button {
      background: #111; color: #fff; border: none; padding: 7px 14px;
      font-size: 12px; cursor: pointer;
    }
    @media print { .print-bar { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>Print-ready A4 Curriculum Vitae</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <header>
    <div>
      <h1>${PROFILE.name}</h1>
      <div class="role">${PROFILE.role} · ${PROFILE.headline}</div>
    </div>
    <div class="contact">
      ${PROFILE.email}<br/>
      Born: ${PROFILE.birthDate}<br/>
      ${PROFILE.location}<br/>
      WhatsApp: ${PROFILE.whatsappDisplay}
    </div>
  </header>
  <section>
    <h2>Profile Summary</h2>
    <p>${PROFILE.intro}</p>
  </section>
  <section>
    <h2>Education &amp; Training</h2>
    ${educationHtml}
  </section>
  <section>
    <h2>Technical Skills</h2>
    <ul>${skillsHtml}</ul>
  </section>
  <section>
    <h2>Academic Focus &amp; Goals</h2>
    ${ambitionsHtml}
  </section>
  <section>
    <h2>Services Offered</h2>
    <p class="services-line">${servicesHtml}</p>
  </section>
</body>
</html>`;
}

export function downloadCv(): void {
  const html = buildCvHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rim_Bdr_Kawar_CV.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
