import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import dataset from './data/startups.json';
import './styles.css';

const downloads = [
  {
    label: 'Download PDF memo',
    href: '/downloads/Emerging_AI_Infrastructure_and_Robotics_Opportunities_for_Sky9_Capital.pdf',
    detail: 'Research memo and Vellum deep dive'
  },
  {
    label: 'Download completed Excel model',
    href: '/downloads/Sky9_Technical_Startup_Sourcing_Model.xlsx',
    detail: '55 companies, formulas, dashboard, sources'
  },
  {
    label: 'Download starter Excel model',
    href: '/downloads/Sky9_Technical_Startup_Sourcing_Starter.xlsx',
    detail: 'Reusable template with sample rows'
  }
];

const factorTape = [
  'Tech moat 20%',
  'Founder fit 15%',
  'Market size 15%',
  'Customer urgency 15%',
  'Competitive position 10%',
  'Global scalability 10%',
  'Valuation risk 10%',
  'Sky9 edge 5%'
];

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return progress;
}

function formatMoney(value) {
  if (!value && value !== 0) return 'n/a';
  if (value >= 1000) return `$${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}B`;
  return `$${value}M`;
}

function Nav({ progress }) {
  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <nav className="nav">
        <a href="#top" className="brand">Sky9 Sourcing Engine</a>
        <div className="nav-links">
          <a href="#screen">Screen</a>
          <a href="#companies">Companies</a>
          <a href="#framework">Framework</a>
          <a href="#analyst">Analyst</a>
          <a href="#downloads">Downloads</a>
        </div>
      </nav>
    </>
  );
}

function Hero({ topCompanies }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((v) => (v + 1) % topCompanies.length), 2400);
    return () => clearInterval(timer);
  }, [topCompanies.length]);
  const active = topCompanies[index];

  return (
    <header className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-content">
        <p className="eyebrow">Application work sample</p>
        <h1>Technical startup sourcing for Sky9 Capital</h1>
        <p className="hero-copy">
          A finance-style microsite for screening AI infrastructure, robotics, security, vertical software, and finance automation companies.
          Built to support the PDF memo and the formula-driven diligence workbook.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#downloads">Get the files</a>
          <a className="button ghost" href="#companies">Explore the universe</a>
        </div>
      </div>
      <aside className="score-card" aria-label="Animated market score card">
        <div className="card-topline">Current top score</div>
        <div className="score-number">{active.score.toFixed(1)}</div>
        <div className="score-name">{active.company}</div>
        <div className="score-sector">{active.sector} | {active.stage}</div>
        <div className="mini-bars">
          {Object.entries(active.metrics).slice(0, 5).map(([key, value]) => (
            <div className="mini-bar" key={key}>
              <span>{key}</span>
              <b style={{ width: `${value * 20}%` }} />
            </div>
          ))}
        </div>
      </aside>
    </header>
  );
}

function Ticker() {
  const row = [...factorTape, ...factorTape, ...factorTape];
  return (
    <div className="ticker" aria-label="Moving factor ticker tape">
      <div className="ticker-track">
        {row.map((item, idx) => <span key={`${item}-${idx}`}>{item}</span>)}
      </div>
    </div>
  );
}

function Screen({ companies }) {
  const sectors = dataset.sectorCounts;
  return (
    <section className="section light" id="screen">
      <div className="section-heading">
        <p className="eyebrow dark">Market screen</p>
        <h2>Built like an associate sourcing pack, not a product demo</h2>
        <p>
          The screen ranks 55 companies by weighted factors, then uses stage fit and valuation risk to decide where to spend diligence time.
        </p>
      </div>
      <div className="metrics-grid">
        <div className="metric"><span>55</span><p>companies screened</p></div>
        <div className="metric"><span>5</span><p>sector lenses</p></div>
        <div className="metric"><span>{companies.filter(c => c.recommendation === 'Pursue').length}</span><p>pursue calls</p></div>
        <div className="metric"><span>{companies[0].score.toFixed(1)}</span><p>highest raw score</p></div>
      </div>
      <div className="screen-layout">
        <div className="panel narrative">
          <h3>Top strategic targets</h3>
          <p><b>Vellum AI</b> is the recommended deep dive because it is early enough to act on and concrete enough to test through product diligence.</p>
          <p><b>FieldAI</b> is the highest raw score, but valuation and deployment cost need a tighter check.</p>
          <p><b>Rillet</b> adds a finance automation angle that lines up with Sky9's fintech focus.</p>
        </div>
        <div className="panel sector-bars">
          <h3>Sector mix</h3>
          {Object.entries(sectors).map(([name, count]) => (
            <div className="sector-row" key={name}>
              <span>{name}</span>
              <div><b style={{ width: `${(count / 16) * 100}%` }} /></div>
              <em>{count}</em>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanyCard({ company }) {
  return (
    <article className="company-card">
      <div className="card-head">
        <div>
          <h3>{company.company}</h3>
          <p>{company.sector}</p>
        </div>
        <span className={`pill ${company.recommendation.toLowerCase().replaceAll(' ', '-')}`}>{company.recommendation}</span>
      </div>
      <div className="score-line">
        <strong>{company.score.toFixed(1)}</strong>
        <div><b style={{ width: `${company.score}%` }} /></div>
      </div>
      <dl>
        <div><dt>Stage</dt><dd>{company.stage}</dd></div>
        <div><dt>HQ</dt><dd>{company.hq}</dd></div>
        <div><dt>Funding</dt><dd>{company.round}</dd></div>
        <div><dt>Public funding</dt><dd>{formatMoney(company.funding)}</dd></div>
      </dl>
      <p className="card-note">{company.note}</p>
      <p className="signal"><b>Technical signal:</b> {company.technicalSignal}</p>
    </article>
  );
}

function Companies({ companies }) {
  const [sector, setSector] = useState('All');
  const [stage, setStage] = useState('All');
  const [query, setQuery] = useState('');
  const sectors = ['All', ...new Set(companies.map(c => c.sector))];
  const stages = ['All', ...new Set(companies.map(c => c.stage))];

  const filtered = useMemo(() => {
    return companies.filter(c => {
      const sectorOk = sector === 'All' || c.sector === sector;
      const stageOk = stage === 'All' || c.stage === stage;
      const text = `${c.company} ${c.sector} ${c.subsector} ${c.note}`.toLowerCase();
      return sectorOk && stageOk && text.includes(query.toLowerCase());
    }).slice(0, 18);
  }, [companies, sector, stage, query]);

  return (
    <section className="section" id="companies">
      <div className="section-heading compact">
        <p className="eyebrow dark">Company universe</p>
        <h2>Filter the sourced market</h2>
        <p>The website is for exploration. The Excel model is the source of truth for formulas and source links.</p>
      </div>
      <div className="filters">
        <label>Sector<select value={sector} onChange={(e) => setSector(e.target.value)}>{sectors.map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Stage<select value={stage} onChange={(e) => setStage(e.target.value)}>{stages.map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Search<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Vellum, robotics, evals" /></label>
      </div>
      <div className="cards-grid">
        {filtered.map(company => <CompanyCard key={company.company} company={company} />)}
      </div>
    </section>
  );
}

function Framework() {
  const rows = [
    ['AI infrastructure', 'Evaluate, deploy, monitor, and manage production AI applications.', 'Vellum AI, Braintrust, Contextual AI'],
    ['Robotics', 'Autonomy software and data loops for physical operations.', 'FieldAI, Dyna Robotics, Apptronik'],
    ['Security', 'Controls for data exposure, model behavior, permissions, and audit logs.', 'Noma Security, Prompt Security, Patronus AI'],
    ['Finance automation', 'Close, reporting, accounting, research, and compliance workflows.', 'Rillet, Numeric, Rogo, Basis'],
    ['Vertical software', 'Domain-specific workflow systems with data ownership.', 'Tennr, Norm Ai, Trunk Tools, Hebbia']
  ];
  return (
    <section className="section cream" id="framework">
      <div className="section-heading">
        <p className="eyebrow dark">Investment framework</p>
        <h2>Where the screen spends diligence time</h2>
        <p>The goal is to find companies with a clear buyer, repeated workflow, testable technical claim, and a path to global expansion.</p>
      </div>
      <div className="framework-table">
        {rows.map(([title, need, examples]) => (
          <div className="framework-row" key={title}>
            <h3>{title}</h3>
            <p>{need}</p>
            <span>{examples}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Analyst({ companies }) {
  const [companyName, setCompanyName] = useState('Vellum AI');
  const [question, setQuestion] = useState('What are the three most important diligence questions before a founder call?');
  const [answer, setAnswer] = useState('Select a company and run the analyst route. On Vercel, the NVIDIA key stays on the server.');
  const [loading, setLoading] = useState(false);
  const company = companies.find(c => c.company === companyName) || companies[0];

  async function runAnalysis() {
    setLoading(true);
    setAnswer('Running server-side analysis...');
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: company.company,
          context: `${company.sector}. ${company.stage}. ${company.note}. Technical signal: ${company.technicalSignal}. Traction signal: ${company.tractionSignal}. Score: ${company.score}.`,
          question
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Request failed.');
      setAnswer(data.analysis);
    } catch (error) {
      setAnswer(`Server route not available yet: ${error.message}\n\nDeploy on Vercel and add NVIDIA_API_KEY as an environment variable. Use vercel dev to test the real API route locally.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section dark-section" id="analyst">
      <div className="section-heading inverted">
        <p className="eyebrow">AI analyst module</p>
        <h2>Private-key server route included</h2>
        <p>The frontend posts only company context and a question. The key is read inside api/analyze.js on Vercel.</p>
      </div>
      <div className="analyst-layout">
        <div className="analyst-controls">
          <label>Company<select value={companyName} onChange={(e) => setCompanyName(e.target.value)}>{companies.slice(0, 25).map(c => <option key={c.company}>{c.company}</option>)}</select></label>
          <label>Question<textarea value={question} onChange={(e) => setQuestion(e.target.value)} /></label>
          <button className="button primary" onClick={runAnalysis} disabled={loading}>{loading ? 'Running...' : 'Run analyst note'}</button>
        </div>
        <pre className="analyst-output">{answer}</pre>
      </div>
    </section>
  );
}

function Deliverables() {
  return (
    <section className="section" id="downloads">
      <div className="section-heading">
        <p className="eyebrow dark">Deliverables</p>
        <h2>Use the PDF and Excel first, then the website</h2>
        <p>
          Best packaging: keep the PDF and Excel files separate for email, and also include them inside the website as downloads.
          That makes the Vercel site self-contained without forcing Sky9 to use the site to review the memo.
        </p>
      </div>
      <div className="download-grid">
        {downloads.map(item => (
          <a className="download-card" href={item.href} download key={item.href}>
            <span>{item.label}</span>
            <p>{item.detail}</p>
          </a>
        ))}
      </div>
      <div className="explain-grid">
        <div><h3>PDF</h3><p>Investment judgment: thesis, screen, top candidates, and Vellum memo.</p></div>
        <div><h3>Excel</h3><p>Analytical proof: formulas, weights, market sizing, source URLs, and ranking logic.</p></div>
        <div><h3>Website</h3><p>Interactive appendix: filtering, score cards, downloads, and the server-side analyst route.</p></div>
      </div>
    </section>
  );
}

function App() {
  const progress = useScrollProgress();
  const companies = dataset.companies;
  const topCompanies = companies.slice(0, 6);
  return (
    <>
      <Nav progress={progress} />
      <Hero topCompanies={topCompanies} />
      <Ticker />
      <Screen companies={companies} />
      <Companies companies={companies} />
      <Framework />
      <Analyst companies={companies} />
      <Deliverables />
      <footer className="footer">Prepared as a Sky9 Capital Associate Investor application work sample. Public data only. Validate company data before use.</footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
