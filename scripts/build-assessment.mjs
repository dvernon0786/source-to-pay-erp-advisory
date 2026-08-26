import { page, orgSchema, breadcrumbSchema, articleSchema, faqSchema } from './layout.mjs';

const title = 'Book an Assessment — Source-to-Pay ERP Advisory';
const description = 'Book a structured assessment covering procurement, sourcing, supplier, contract, ERP, and integration priorities before you shortlist a vendor.';
const path = '/erp-assessment';

const faqs = [
  { q: 'What happens after I submit this form?', a: 'You will receive a direct reply to schedule a structured conversation covering your current source-to-pay stack, the specific problem you are trying to solve, and whether a vendor evaluation is the right next step.' },
  { q: 'Is this a sales call for a specific software product?', a: 'No. This advisory is independent of any single ERP or CLM vendor. The assessment maps your process and system gaps first; which category of system (if any) addresses them comes after that mapping, not before it.' },
  { q: 'What should I have ready before the assessment?', a: 'A rough sense of your addressable spend by category, your current systems (ERP, existing point solutions), and the specific pain point that prompted the search — a failed audit, a missed renewal, maverick spend, or a slow procurement cycle.' },
];

const body = `
<section class="hero">
  <span class="eyebrow">Book an Assessment</span>
  <h1>Map your source-to-pay transformation before you shortlist a vendor.</h1>
  <p class="lead">A structured conversation covering procurement, sourcing, supplier, contract, ERP, and integration priorities &mdash; framed around your process gaps, not a product pitch.</p>
</section>

<section class="section bg-dark">
  <div class="container split even">
    <div class="form-card">
      <h3>Request an assessment</h3>
      <form action="/api/assessment" method="post">
        <div class="field">
          <label for="organization">Organization <span class="req">*</span></label>
          <input id="organization" name="organization" required autocomplete="organization">
        </div>
        <div class="field">
          <label for="name">Name <span class="req">*</span></label>
          <input id="name" name="name" required autocomplete="name">
        </div>
        <div class="field">
          <label for="email">Email <span class="req">*</span></label>
          <input id="email" type="email" name="email" required autocomplete="email">
        </div>
        <div class="field">
          <label for="focus">Primary focus <span class="req">*</span></label>
          <select id="focus" name="focus" required>
            <option value="" disabled selected>Select an area</option>
            <option>Contract management</option>
            <option>E-procurement</option>
            <option>Strategic sourcing</option>
            <option>Supplier management</option>
            <option>ERP / integration</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div class="field">
          <label for="message">What prompted this search?</label>
          <textarea id="message" name="message" rows="5" placeholder="e.g. failed compliance audit, maverick spend, missed contract renewal, slow procurement cycle"></textarea>
        </div>
        <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-primary" type="submit" style="width:100%">Request assessment &rarr;</button>
      </form>
    </div>
    <div>
      <span class="eyebrow">What to Expect</span>
      <h2>An assessment, not a pitch</h2>
      <hr class="accent-line">
      <p class="body-copy">This conversation maps where your source-to-pay stack has the most exposure &mdash; maverick spend, untracked contract obligations, unvetted supplier risk, or slow procurement cycles &mdash; before any vendor conversation starts.</p>
      <div class="usp-grid" style="margin-top:2rem">
        <div class="usp-tile tint"><h4>Independent</h4><p>Not affiliated with Oracle, SAP, Salesforce, or NetSuite.</p></div>
        <div class="usp-tile neutral"><h4>Process-first</h4><p>Systems get recommended after the process gap is clear, not before.</p></div>
        <div class="usp-tile neutral"><h4>Honest ranges</h4><p>Cost estimates as ranges with stated assumptions, never a single number.</p></div>
        <div class="usp-tile tint"><h4>No fabricated claims</h4><p>What we don't know yet, we say so.</p></div>
      </div>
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
    <div class="faq-shell">
      ${faqs.map((qa) => `<details class="faq-row">
        <summary><span>${qa.q}</span><span class="toggle">+</span></summary>
        <p class="answer">${qa.a}</p>
      </details>`).join('\n      ')}
    </div>
  </div>
</section>
`;

export const html = page({
  title,
  description,
  path,
  jsonLd: [
    orgSchema(),
    articleSchema({ headline: title, description, path }),
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book an Assessment', path }]),
    faqSchema(faqs),
  ],
  bodyHtml: body,
});
