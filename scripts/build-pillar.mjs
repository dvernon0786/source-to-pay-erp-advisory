import { page, orgSchema, breadcrumbSchema, articleSchema, faqSchema } from './layout.mjs';
import { PILLARS } from './pillars-data.mjs';

function relatedPillars(current) {
  return PILLARS.filter((p) => p.slug !== current.slug).slice(0, 6);
}

function renderScenarios(pillar) {
  return pillar.scenarios.map((s) => `<article class="card">
    <div class="icon-chip">&rarr;</div>
    <h3>${s.name}</h3>
    <p>${s.detail}</p>
  </article>`).join('\n      ');
}

function renderRoiTable(pillar) {
  return `<div class="table-wrap">
    <table>
      <thead><tr><th>Input</th><th>Typical range</th></tr></thead>
      <tbody>
        ${pillar.roiInputs.map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${v}</td></tr>`).join('\n        ')}
      </tbody>
    </table>
  </div>`;
}

function renderComplianceTable(pillar) {
  return `<div class="table-wrap">
    <table>
      <thead><tr><th>Requirement</th><th>Control</th><th>Evidence</th></tr></thead>
      <tbody>
        ${pillar.complianceRows.map(([req, ctrl, ev]) => `<tr><td><strong>${req}</strong></td><td>${ctrl}</td><td>${ev}</td></tr>`).join('\n        ')}
      </tbody>
    </table>
  </div>`;
}

function renderFaq(pillar) {
  return `<div class="faq-shell">
    ${pillar.faqs.map((qa) => `<details class="faq-row">
      <summary><span>${qa.q}</span><span class="toggle">+</span></summary>
      <p class="answer">${qa.a}</p>
    </details>`).join('\n    ')}
  </div>`;
}

export function buildPillar(pillar) {
  const title = pillar.title;
  const description = `A practitioner's guide to ${pillar.keyword}: selection criteria, cost ranges, compliance considerations, and a scenario-based evaluation framework. Book an assessment with an implementation advisor.`;
  const path = `/pillar/${pillar.slug}`;
  const related = relatedPillars(pillar);

  const body = `
<section class="hero">
  <a class="breadcrumb" href="/">&larr; Home</a>
  <span class="eyebrow">Pillar Guide &middot; Book an Assessment</span>
  <h1>${pillar.title}</h1>
  <p class="lead">${pillar.heroLead}</p>
  <div class="kicker-row">
    <span class="keyword-chip">${pillar.keyword} &middot; ${pillar.volume} search volume</span>
  </div>
  <div class="btn-row">
    <a class="btn btn-primary" href="/erp-assessment">Book an assessment &rarr;</a>
    <a class="btn btn-outline" href="#faq">Jump to FAQ</a>
  </div>
</section>

<section class="section bg-dark">
  <div class="container split">
    <div>
      <span class="eyebrow">Definition</span>
      <h2>${pillar.definitionHeading}</h2>
      <hr class="accent-line">
      <div class="prose">
        ${pillar.definitionBody.map((p) => `<p class="body-copy">${p}</p>`).join('\n        ')}
      </div>
    </div>
    <div>
      <div class="cta-card">
        <h3>Not sure this is the right layer to fix first?</h3>
        <p class="body-copy" style="margin-top:.75rem">A short assessment maps where your source-to-pay stack has the most exposure &mdash; before you commit budget to any one system.</p>
        <div class="btn-row"><a class="btn btn-primary" href="/erp-assessment">Book an assessment &rarr;</a></div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-dark-mid">
  <div class="container">
    <span class="eyebrow">In the Source-to-Pay Lifecycle</span>
    <h2>${pillar.lifecycleHeading}</h2>
    <hr class="accent-line">
    <div class="prose">
      ${pillar.lifecycleBody.map((p) => `<p class="body-copy">${p}</p>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section bg-dark">
  <div class="container">
    <div class="intro-block">
      <span class="eyebrow">Evaluation Framework</span>
      <h2>${pillar.requirementsHeading}</h2>
      <hr class="accent-line" style="margin-left:auto;margin-right:auto">
      <p class="lead">${pillar.requirementsIntro}</p>
    </div>
    <div class="grid">
      ${renderScenarios(pillar)}
    </div>
  </div>
</section>

<section class="section bg-black">
  <div class="container">
    <span class="eyebrow">Integration &amp; Data Quality</span>
    <h2>Integration considerations</h2>
    <hr class="accent-line">
    <div class="prose">
      ${pillar.integrationBody.map((p) => `<p class="body-copy">${p}</p>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section bg-dark-mid">
  <div class="container">
    <span class="eyebrow">Cost &amp; ROI Model</span>
    <h2>What this costs, and what it returns</h2>
    <hr class="accent-line">
    <p class="body-copy prose">Typical planning inputs used to build a business case. These are ranges to validate against your own spend and organizational data, not vendor quotes.</p>
    ${renderRoiTable(pillar)}
    <div class="note">
      <p><strong>Worked scenario (hypothetical):</strong> ${pillar.roiCalc}</p>
    </div>
    <p class="muted" style="font-size:13px;margin-top:1rem">${pillar.roiCaveat}</p>
    <p class="body-copy" style="margin-top:1.5rem"><strong style="color:var(--color-white)">Typical cost range:</strong> ${pillar.costRange}</p>
  </div>
</section>

<section class="section bg-dark">
  <div class="container">
    <span class="eyebrow">Compliance Matrix</span>
    <h2>Where this system touches regulation</h2>
    <hr class="accent-line">
    ${renderComplianceTable(pillar)}
  </div>
</section>

<section class="section bg-black">
  <div class="container">
    <span class="eyebrow">Related Guides</span>
    <h2>The rest of the source-to-pay stack</h2>
    <hr class="accent-line">
    <div class="grid">
      ${related.map((p) => `<article class="card">
        <h3>${p.title}</h3>
        <p>${p.homeSummary}</p>
        <a class="link-cta" href="/pillar/${p.slug}">Read the guide &rarr;</a>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section bg-dark-mid" id="faq">
  <div class="container">
    <div class="intro-block">
      <span class="eyebrow">FAQ</span>
      <h2>Common questions</h2>
      <hr class="accent-line" style="margin-left:auto;margin-right:auto">
    </div>
    ${renderFaq(pillar)}
  </div>
</section>

<section class="section bg-black">
  <div class="container">
    <div class="bottom-cta">
      <span class="eyebrow">Book an Assessment</span>
      <h2>Ready to evaluate ${pillar.keyword} for your organization?</h2>
      <p class="body-copy">A structured conversation covering process ownership, integration boundaries, and total cost of ownership &mdash; before you talk to a vendor.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/erp-assessment">Book an assessment &rarr;</a>
      </div>
    </div>
  </div>
</section>
`;

  const jsonLd = [
    orgSchema(),
    articleSchema({ headline: title, description, path }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Pillar', path: '/pillar' },
      { name: pillar.title, path },
    ]),
    faqSchema(pillar.faqs),
  ];

  return page({ title, description, path, jsonLd, bodyHtml: body });
}
