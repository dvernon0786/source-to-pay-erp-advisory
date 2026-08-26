import { page, orgSchema, articleSchema } from './layout.mjs';
import { PILLARS } from './pillars-data.mjs';

const title = 'Source-to-Pay ERP Advisory';
const description = 'Independent advisory for enterprise source-to-pay, procurement, sourcing, supplier, and contract management system selection.';

const body = `
<section class="hero">
  <span class="eyebrow">Source-to-Pay &middot; Enterprise Advisory</span>
  <h1>Source-to-pay systems, evaluated the way a steering committee actually decides.</h1>
  <p class="lead">An independent reference for procurement, sourcing, supplier, and contract management technology &mdash; written for the people who have to defend the shortlist, not just build it.</p>
  <div class="btn-row">
    <a class="btn btn-primary" href="/erp-assessment">Book an assessment &rarr;</a>
    <a class="btn btn-outline" href="#guides">Read the guides</a>
  </div>
</section>

<section class="section bg-black" id="guides">
  <div class="container">
    <div class="intro-block">
      <span class="eyebrow">The Guide Set</span>
      <h2>Seven pillars. One source-to-pay architecture.</h2>
      <hr class="accent-line" style="margin-left:auto;margin-right:auto">
      <p class="lead">Each guide below addresses one part of the source-to-pay stack &mdash; contracts, procurement, sourcing, and suppliers &mdash; at the depth an evaluation committee needs before it will put a vendor in front of a steering committee.</p>
    </div>
    <div class="grid">
      ${PILLARS.map((p) => `<article class="card">
        <h3>${p.title}</h3>
        <p>${p.homeSummary}</p>
        <a class="link-cta" href="/pillar/${p.slug}">Read the guide &rarr;</a>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section bg-dark">
  <div class="container split">
    <div>
      <span class="eyebrow">Why This Exists</span>
      <h2>Most source-to-pay content is written to rank, not to be trusted.</h2>
      <hr class="accent-line">
      <p class="body-copy">Search results for "contract management software" or "e-procurement software" are dominated by vendor marketing pages and affiliate comparison sites with an obvious conflict of interest. Neither is built for the reader who has to build a business case, run a scenario-based evaluation, and defend the decision to finance, legal, and IT.</p>
      <p class="body-copy">This site does one thing: lay out the process, cost ranges, compliance considerations, and evaluation criteria for each part of the source-to-pay stack &mdash; sourced, honest about ranges and assumptions, and free of vendor-sponsored rankings.</p>
    </div>
    <div>
      <div class="cta-card">
        <h3>What every guide includes</h3>
        <div class="article-body" style="max-width:none;margin-top:1rem">
          <ul>
            <li>A cost range with stated assumptions, never a single number</li>
            <li>A scenario-based evaluation framework, not a feature checklist</li>
            <li>A compliance matrix where the topic touches regulation</li>
            <li>Primary-source citations, not summaries of other summaries</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-black">
  <div class="container">
    <div class="bottom-cta">
      <span class="eyebrow">Book an Assessment</span>
      <h2>Map your source-to-pay transformation before you shortlist a vendor.</h2>
      <p class="body-copy">A structured conversation covering procurement, sourcing, supplier, contract, ERP, and integration priorities &mdash; before the RFP goes out, not after.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/erp-assessment">Book an assessment &rarr;</a>
      </div>
    </div>
  </div>
</section>
`;

export const html = page({
  title,
  description,
  path: '/',
  jsonLd: [orgSchema(), articleSchema({ headline: title, description, path: '/' })],
  bodyHtml: body,
});
