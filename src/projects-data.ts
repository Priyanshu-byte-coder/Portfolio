/**
 * Full project registry, powers the dedicated /projects/:id pages.
 * `id` is the URL slug. `accent` recolors the whole page. `motif` picks the
 * signature animated visual rendered in the page hero.
 *
 * Media: drop images/videos into  src/assets/projects/<id>/  and they appear
 * automatically in the page's gallery (nothing breaks if the folder is empty).
 */

export type MotifKind =
  | 'terminal'
  | 'scanline'
  | 'gauge'
  | 'waveform'
  | 'shield'
  | 'heatmap'
  | 'chips'
  | 'spectral'
  | 'orbit'
  | 'ticker';

export interface ProjectNumber { value: string; label: string; }
export interface ProjectStorySection { heading: string; body: string; }
export interface ProjectLink { label: string; url: string; }

export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  /** sortable start date (YYYY-MM-DD, from repo creation / competition start) */
  date: string;
  /** human-readable date label shown on the page */
  year: string;
  role: string;
  badge?: string;
  accent: string;
  motif: MotifKind;
  /** lines rendered inside the terminal motif (terminal kind only) */
  terminal?: string[];
  summary: string;
  numbers: ProjectNumber[];
  tech: string[];
  links: ProjectLink[];
  story: ProjectStorySection[];
  highlights: string[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    id: 'baaki',
    title: 'baaki',
    subtitle: 'Settlement reconciliation that counts rupees recovered',
    category: 'FinTech · Audit Engine',
    date: '2026-08-25',
    year: 'Aug 2026',
    role: 'Builder · Razorpay AI Buildathon, Track 04',
    badge: 'Razorpay AI Buildathon 2026',
    accent: '#3f7f5f',
    motif: 'ticker',
    summary:
      'Baaki, “the remainder”, reconciles a merchant’s four sources of payment truth: order ledger, gateway payment report, settlement recon report and bank statement. It finds the money that does not add up, decides which of it is worth chasing, files the claims, and then goes back the following month to check whether the money actually came back. It does not finish on “97% reconciled”; it finishes on rupees recovered.',
    numbers: [
      { value: '100%', label: 'Recall · Held-out Seeds' },
      { value: '0.01s', label: '12,158 Records Offline' },
      { value: '48.1%', label: 'Recovery on Pursued Claims' },
      { value: '0', label: 'False Recoveries' },
    ],
    tech: ['Python', 'Reconciliation Engine', 'LLM Tail Stage', 'Evaluation Harness'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/baaki' }],
    story: [
      {
        heading: 'Four hops, four ways to break',
        body: 'Order → payment → settlement row → settlement → bank transaction. Payments captured and never settled, settlements with no bank credit, fees above the contracted rate, GST on gross instead of on fee, refunds netted twice, settlements beyond T+2. Spreadsheets find the big breaks and miss the systematic small ones, the expensive kind.',
      },
      {
        heading: 'Recovered means found again',
        body: 'A claim counts as recovered only when the rupees reappear in a later settlement, never because it was filed, never because the gateway said so. A three-month simulated run claimed ₹16.08L and recovered ₹7.72L; the verifier detected ₹7,72,335.86 of ₹7,72,465.48 actually repaid, with zero false recoveries.',
      },
    ],
    highlights: [
      '100% recall, 96.9–100% precision offline in 0.01 seconds',
      '100% precision with the LLM tail stage (~10s)',
      'Closes the loop: claims are re-checked against next month’s settlements',
    ],
  },
  {
    id: 'prahari',
    title: 'Prahari',
    subtitle: 'Cross-camera vehicle tracking for a state CCTV grid',
    category: 'Computer Vision · GovTech',
    date: '2026-08-27',
    year: 'Aug 2026',
    role: 'Builder · Gujarat Police SENTINEL 2026',
    badge: 'Gujarat Police Innovation Challenge',
    accent: '#5c6fae',
    motif: 'scanline',
    summary:
      'Twenty-six government departments run their own CCTV, their own VMS, their own storage. Prahari leaves all of it in place and adds one thing on top: a sighting, roughly 200 bytes describing one vehicle at one camera. Video never leaves the department that owns it; sightings are what cross the boundary, and sightings are what get correlated, searched and audited. Scaling from 30 cameras to 80,000 becomes a capacity problem, not a redesign.',
    numbers: [
      { value: '~200B', label: 'Per Sighting' },
      { value: '4', label: 'OCR Readers Voting' },
      { value: '30 → 80K', label: 'Cameras, Same Design' },
    ],
    tech: ['YOLOv8 · YOLOv9-t', 'ByteTrack', 'PaddleOCR · EasyOCR', 'Redis Streams', 'TimescaleDB', 'WebSockets', 'OSRM'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/prahari' }],
    story: [
      {
        heading: 'From pixels to a sighting',
        body: 'RTSP / HLS / ONVIF ingest with transport probing and per-camera health; decode on PTS behind a motion gate; YOLOv8s detection and ByteTrack per camera; a trained YOLOv9-t plate detector with multi-frame super-resolution; and a four-reader plate vote (PaddleOCR, EasyOCR, fast-plate-ocr, Tesseract) constrained by Indian-plate grammar.',
      },
      {
        heading: 'From sightings to a route',
        body: 'Sightings flow through Redis Streams into a TimescaleDB hypertable with at-least-once delivery. A watchlist matcher with confusion-class canonicalisation raises alerts over WebSockets, and investigators get an ordered, timestamped, OSRM-snapped route across the network, exportable, audited, and labelled when the system is guessing.',
      },
    ],
    highlights: [
      'No rip-and-replace: federates existing VMS through a thin driver layer',
      'Video stays with its owner; only sightings cross department boundaries',
      'Confidence is banded and shown, the system says when it is guessing',
    ],
  },
  {
    id: 'vouch',
    title: 'Vouch',
    subtitle: 'Every citation, vouched for',
    category: 'Research Integrity · GenAI',
    date: '2026-11-10',
    year: 'Nov 2026',
    role: 'Builder · Threws Odyssey 2026, Team Beyonders',
    badge: 'Threws Odyssey 2026',
    accent: '#8a6a3c',
    motif: 'chips',
    summary:
      'AI writing tools now produce references that look real and do not exist, papers citing non-existent work rose from 1 in 2,828 (2023) to 1 in 277 (early 2026), and fabricated citations were confirmed in papers accepted at NeurIPS 2025. Vouch checks every reference in a paper: does it exist, are its details right, was it retracted, and does it actually support the claim. Every verdict comes with its evidence.',
    numbers: [
      { value: '6', label: 'Open Indexes Searched' },
      { value: '73,718', label: 'Retraction Notices' },
      { value: '86', label: 'Paper-mill Fingerprints' },
      { value: '0.03¢', label: 'LLM Cost / Reference' },
    ],
    tech: ['Python', 'Node', 'GROBID', 'Crossref · OpenAlex · arXiv', 'LLM Claim Verification', 'Vercel'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/vouch' },
      { label: 'Live', url: 'https://vouch-theta-one.vercel.app' },
    ],
    story: [
      {
        heading: 'A cascade, not one database',
        body: 'Existence is checked across Crossref, OpenAlex, arXiv, DataCite, Open Library and Semantic Scholar, routed by reference type and stopping at the first confident match. Title, authors, year, venue and DOI are compared field by field, and a real DOI attached to the wrong title is caught first.',
      },
      {
        heading: 'Evidence or abstain',
        body: 'An open LLM compares each citing sentence with the cited abstract and must quote its evidence, the quote is verified against the abstract, or abstain. Labels describe evidence, never people, and anything Vouch cannot verify goes to a human.',
      },
    ],
    highlights: [
      'Reads arXiv LaTeX source, PDFs (GROBID) or a pasted reference list',
      'Live, streamed report with an evidence card per reference',
      'Reproducible: every verdict comes from public data',
    ],
  },
  {
    id: 'helioops',
    title: 'HelioOps',
    subtitle: 'Space-weather advisories operators can act on',
    category: 'Space Tech · Verified GenAI',
    date: '2026-08-25',
    year: 'Aug 2026',
    role: 'Team Member · International Finalist, FARAWAY',
    badge: 'International Finalist · FARAWAY by ZUUP',
    accent: '#e08a3c',
    motif: 'orbit',
    summary:
      'A coronal mass ejection gives Earth 15 to 60 hours of warning, but a dispatcher who reads "G4 Watch, Kp 8.3" still doesn’t know which polar flights to move or which radio frequency to fall back to. HelioOps turns a solar storm into cited, machine-verified instructions for aviation, power-grid, maritime and telecom operators: it detects the CME in coronagraph imagery, predicts GPS error and HF blackout, writes each industry’s action list from the regulations, and verifies every value before it ships. International Finalist at FARAWAY by ZUUP, Top 100 of 11,000+ registrations across 12+ countries.',
    numbers: [
      { value: '29h', label: 'Warning Window' },
      { value: '8s', label: 'Full Pipeline' },
      { value: '95.9%', label: 'GPS Interval Coverage' },
      { value: '284', label: 'Backend Tests' },
    ],
    tech: ['Python 3.12', 'FastAPI', 'OpenCV', 'SunPy · Astropy', 'LightGBM', 'Optuna', 'ChromaDB', 'Groq gpt-oss', 'React 18', 'three.js'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/HelioOps' },
      { label: 'Live', url: 'https://helioops.dpdns.org' },
      { label: 'Video', url: 'https://youtu.be/M9oVznMIBEE' },
    ],
    story: [
      {
        heading: 'Detection without guessing',
        body: 'CCOR-1 and SOHO LASCO frames go through running-difference imaging, an annular mask and an 8-step threshold detector, then fuse with NASA DONKI, GOES X-ray flux, DSCOVR solar-wind data and NOAA alerts into one StormEvent, 91% fused confidence, and zero random numbers anywhere in detection.',
      },
      {
        heading: 'Calibrated predictions',
        body: 'Six LightGBM quantile models (Optuna-tuned, 470 KB total) predict GPS L1 error and HF radio blackout with prediction intervals: 12.8 m GPS error with 95.9% interval coverage against a nominal 95%, and HF blackout with 94.2% coverage.',
      },
      {
        heading: 'Advice that is checked',
        body: 'Advisories are written by Groq gpt-oss-120b over a 918-chunk regulation corpus (ICAO, maritime, telecom, grid, NOAA impact matrix) and audited by a second model. Two layers refuse to use a language model at all: severity per industry comes from a fixed NOAA-scale matrix, and a deterministic verifier blocks any value the regulations don’t support.',
      },
    ],
    highlights: [
      'International Finalist, Top 100 of 11,000+ registrations, 12+ countries',
      '4/4 advisories verified, 6/6 provenance steps on every chain',
      'Deterministic verifier caught 1/1 unsafe value',
      'Calibrated quantile predictions, not point guesses',
    ],
  },
  {
    id: 'airlock',
    title: 'Airlock',
    subtitle: 'A sandboxed accounts-payable AI agent',
    category: 'AI Security · Agents',
    date: '2026-11-01',
    year: 'Nov 2026',
    role: 'Team Beyonders · Vultr: Agent Rush',
    badge: 'Vultr: Agent Rush Hackathon',
    accent: '#c4563e',
    motif: 'shield',
    summary:
      'Accounts-payable teams open hundreds of untrusted invoices a day, and once an AI agent reads them, an invoice becomes a way to attack the agent itself: hidden instructions, hostile pay-links, requests to dump secrets. Airlock opens every invoice inside a disposable Vultr gVisor sandbox. A malicious invoice can fool the model, but it can’t reach the money, the secrets or the servers, and a deterministic policy engine, not an LLM, makes the final call.',
    numbers: [
      { value: '40/40', label: 'Outcome Accuracy' },
      { value: '22/22', label: 'Attacks Caught' },
      { value: '0%', label: 'False Positives' },
      { value: '$0.009', label: 'LLM Cost / Invoice' },
    ],
    tech: ['Python', 'Vultr Inference', 'gVisor Sandboxes', 'Playwright', 'Vision LLM', 'Policy Engine'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Viranshul-P/vultr-agent-rush' },
      { label: 'Video', url: 'https://youtu.be/fOS1BW82LaI' },
    ],
    story: [
      {
        heading: 'Everything risky happens in the sandbox',
        body: 'A fixed scanner flags hidden and white text; the model writes Python that runs inside the sandbox to extract typed invoice fields, with errors fed back for up to three retries. Validation checks totals, IBAN/ABA checksums, a 3-way PO + goods-receipt match, duplicates and lookalike sender domains.',
      },
      {
        heading: 'Links opened where they can’t hurt',
        body: 'Any pay-link is opened by a sandboxed Playwright browser behind an egress proxy and judged by a vision model plus rules. A deterministic policy engine sets the outcome, CLEAR, HOLD, BLOCK or QUARANTINE, and a human must approve before anything posts to the ERP.',
      },
    ],
    highlights: [
      'Live eval on 40 invoices: 100% outcome accuracy, 0% false positives',
      'Injection 6/6, phishing 4/4, duplicate 6/6, bank-change 6/6 caught',
      '11/11 gVisor security drills passed',
      'p50 20s / p95 36s per invoice',
    ],
  },
  {
    id: 'thirst',
    title: 'Thirst',
    subtitle: 'Run GPU jobs at the hour that takes the least water',
    category: 'Climate · Developer Tool',
    date: '2026-10-09',
    year: 'Oct 2026',
    role: 'Team Member · Infra, CLI & Web',
    badge: 'On PyPI · pip install thirst',
    accent: '#4f9fc4',
    motif: 'gauge',
    summary:
      'Training a model on a GPU uses electricity, and that electricity uses water twice, at the power plant and in the building that carries the heat away, often in India’s most water-stressed cities. Thirst plans each job’s start hour, pauses and GPU power cap to use the least water and CO₂ while still meeting the deadline, runs it, and issues a signed receipt: energy measured from the GPU, water and CO₂ modelled from it, compared with starting right away.',
    numbers: [
      { value: '4', label: 'Plan → Run → Receipt → Rating' },
      { value: 'NVML', label: 'Measured Energy' },
      { value: '0.3.2', label: 'Released on PyPI' },
    ],
    tech: ['Python CLI', 'NVML Power Capping', 'AWS Amplify', 'GitHub Actions OIDC', 'PyPI Trusted Publishing', 'React', 'Playwright'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Neal006/Thirst' },
      { label: 'Live', url: 'https://main.dzxkrtlc7xqfx.amplifyapp.com' },
      { label: 'PyPI', url: 'https://pypi.org/project/thirst/' },
    ],
    story: [
      {
        heading: 'Plain maths, then a receipt',
        body: 'The planner is deterministic: GPU, count, hours, deadline and city in; start time, pauses and power cap out. thirst run waits for the right hour, lowers the power limit, runs and resumes the script, and always restores the limit, even on Ctrl-C. Receipts roll up into a public lab leaderboard.',
      },
      {
        heading: 'What I shipped',
        body: 'The live AWS stack with GitHub CD via OIDC, PyPI Trusted Publishing for the 0.3.x releases, a green CI pipeline, a Playwright e2e suite (and the accessibility fixes it found), the data-driven web home page, CLI hardening (receipts saved before posting, SIGHUP/SIGCONT handling, https-only API) and 31 more sourced lab GPU profiles.',
      },
    ],
    highlights: [
      'Energy measured on the GPU, never assumed',
      'Power cap always restored, even on interrupt',
      'Released to PyPI via Trusted Publishing',
    ],
  },
  {
    id: 'veritas',
    title: 'Veritas',
    subtitle: 'Grounded product intelligence for industrial commerce',
    category: 'GenAI · Data Enrichment',
    date: '2026-08-02',
    year: 'Aug 2026',
    role: 'Builder · Winner, UNIHACK 2026',
    badge: 'Winner · UNIHACK 2026 by Unilog',
    accent: '#5c8fd6',
    motif: 'terminal',
    terminal: [
      '$ veritas enrich "Apollo 94A-103-01  1/2" BRS BALL VLV 600WOG"',
      'brand → aalberts-ips.us   fetch → 94A_SS1001.pdf',
      'temperature_max = 400 °F',
      '  quote "temperature range: 0°F - 400°F"   ✓ found in source',
      'phase = 1   quote "Poles ..... 1 pole"   ✗ rejected',
      '1,000 rows → 252 columns in 1.2s',
    ],
    summary:
      'Distributors receive forty-character supplier descriptions and have to publish 252-column product records. Veritas enriches them with one rule: a value may only be published if it quotes text that can be found again in the document it claims to come from. The pipeline fetches the manufacturer’s own datasheet from a part number and brand, extracts attributes with an LLM, then re-locates every quote in the source, so a fabricated value arrives with a fabricated quote, and the quote fails the search. Won UNIHACK 2026, Unilog’s national hackathon on AI-powered product intelligence.',
    numbers: [
      { value: '12 → 1', label: 'Fabrications (250 SKUs)' },
      { value: '100%', label: 'Field Accuracy · Gen Layer' },
      { value: '252', label: 'Output Columns' },
      { value: '1.2s', label: '1,000 Rows Offline' },
    ],
    tech: ['Python', 'LLM Extraction', 'FastAPI', 'Docker', 'PDF Parsing', 'Sitemap Crawling'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/veritas-product-intelligence' }],
    story: [
      {
        heading: 'Evidence or it doesn’t ship',
        body: 'The extractor must return the exact supporting quote for every value, and the pipeline searches the cited document for it. Found: publish with citation and provenance. Not found: delete it and count it. The model’s confidence becomes irrelevant, only the document’s contents matter.',
      },
      {
        heading: 'Closing the second gap',
        body: 'The first real model run showed that a real quote can still back an invented value "Poles: 1 pole" published as phase = 1. A second check now requires the quote to contain both the value and something identifying the attribute. That took fabrications from 12 to 1 on the same 250 SKUs, and every failure became a regression test.',
      },
      {
        heading: 'Going and getting the document',
        body: 'The spec usually lives only on the manufacturer’s site. Veritas resolves the brand to the manufacturer’s own domain and fetches datasheets through three tiers, a registered document index, robots.txt → sitemap.xml, then a same-domain search, and reports an unknown brand rather than guessing.',
      },
    ],
    highlights: [
      'Winner, UNIHACK 2026 national hackathon by Unilog',
      'Every published attribute cites the exact sentence it came from',
      'Fabrications cut from 12 to 1 on 250 SKUs by a second evidence check',
      'Reproduces Unilog’s worked rows character for character',
      'Whole 1,000-row sheet → 252 columns offline in 1.2 seconds',
    ],
  },
  {
    id: 'contextrot',
    title: 'contextrot',
    subtitle: 'Find out where your coding agent starts degrading',
    category: 'Open Source · Developer Tool',
    date: '2026-07-02',
    year: 'Jul 2026',
    role: 'Creator & Maintainer',
    badge: '22K+ Downloads on PyPI',
    accent: '#6fae5c',
    motif: 'terminal',
    terminal: [
      '$ uvx contextrot',
      'scanning ~/.claude/projects … 214 sessions found',
      'extracting signals: edits · retries · re-reads · corrections',
      '',
      'rot curve   ▁▁▂▂▃▄▆█   failure rate vs context fill',
      '',
      '✗ context rot detected · failures climb 2.4× past 70% fill',
      '→ compact before 60% · trim unused MCP tools',
    ],
    summary:
      'Research shows LLM output quality degrades as context fills, but benchmarks run synthetic tasks in lab conditions. contextrot measures degradation where it actually matters: your own sessions. It reads the JSONL transcripts your agent CLI already keeps on disk, extracts five independent failure signals per step, correlates them with context fill at that moment, and leads with a plain verdict, including "you\'re fine", which is what makes the tool trustworthy when it says you\'re not.',
    numbers: [
      { value: '22K+', label: 'PyPI Downloads' },
      { value: '5', label: 'Failure Signals' },
      { value: '100%', label: 'Local · Zero Upload' },
      { value: '0', label: 'Config Required' },
    ],
    tech: ['Python', 'Statistics', 'CLI', 'JSONL Parsing', 'Claude Code', 'PyPI', 'GitHub Actions CI'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/contextrot' },
      { label: 'PyPI', url: 'https://pypi.org/project/contextrot/' },
    ],
    story: [
      {
        heading: 'The problem',
        body: 'Every coding-agent user feels it: sessions start sharp and get sloppy. Chroma\'s context-rot research and several 2026 papers proved degradation happens far below the window limit, but your degradation point depends on your projects, your MCP setup, your model, your prompting style. No benchmark can tell you that.',
      },
      {
        heading: 'The approach',
        body: 'Agent CLIs log every session to local JSONL transcripts carrying token accounting and behavioral evidence. contextrot extracts five independent failure signals per step, edit failures, retry loops, re-reads, self-corrections, and drift, and correlates each with context fill at that exact moment. Statistical confidence intervals separate real rot from noise, and the report ends with concrete prescriptions: where to compact, what to trim, what it\'s costing you.',
      },
      {
        heading: 'Honest verdicts',
        body: 'Every report leads with one of four answers: context rot detected, edge rot (flat until near the limit), no measurable rot, or not enough data. A tool that can say "your setup is working" earns trust for the times it says the opposite.',
      },
    ],
    highlights: [
      'Zero-config: uvx contextrot · no API keys, no uploads, no setup',
      '22,700+ downloads on PyPI and 150+ GitHub stars',
      'Five behavioral failure signals correlated with context fill',
      'Confidence intervals on the rot curve · statistics, not vibes',
      'Prescriptions, not just diagnosis: compact points, MCP trimming, cost estimates',
    ],
  },
  {
    id: 'spectra-scan',
    title: 'Spectra Scan',
    subtitle: 'Automated paint defect detection on a CNC gantry',
    category: 'Industrial AI · Computer Vision',
    date: '2026-01-09',
    year: 'Jan to Mar 2026',
    role: 'AI Engineer · Team CON-SOL-E',
    badge: 'National Rank #4 · Mitsubishi Electric Cup',
    accent: '#c45d3e',
    motif: 'scanline',
    summary:
      'A real industrial QC platform, not a demo. Spectra Scan inspects painted automotive door panels mounted on a 2m×2m×2m CNC gantry, driving a Mitsubishi PLC over raw MC Protocol TCP, imaging with a HIKROBOT GigE industrial camera, and running a DINOv2 vision pipeline fully offline on an Intel iGPU. Placed National Rank #4 at the Mitsubishi Electric Cup, 6th Edition.',
    numbers: [
      { value: '<500ms', label: 'Inference / Image' },
      { value: '#4', label: 'National Rank' },
      { value: '3', label: 'Defect Classes' },
      { value: '345', label: 'Mapped Error Codes' },
    ],
    tech: ['DINOv2 ViT-B/14', 'OpenVINO', 'FastAPI', 'Electron 39', 'React Three Fiber', 'LangChain', 'LangGraph', 'ChromaDB', 'MC Protocol', 'HIKROBOT MVS SDK'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Mitanshp5/MECup' },
      { label: 'Video', url: 'https://youtu.be/Gq1PI3dG4mY' },
    ],
    story: [
      {
        heading: 'Vision pipeline',
        body: 'A frozen DINOv2 ViT-B/14 encoder feeds a custom multi-scale CNN decoder that segments dust, scratch, and rundown defects. OpenVINO 2024 compiles the whole pipeline for the Intel iGPU, sub-500ms per image with no discrete GPU and no cloud. SciPy connected-components turns masks into per-defect instance counts.',
      },
      {
        heading: 'Hardware control',
        body: 'The gantry speaks Mitsubishi MC Protocol, binary frames over TCP to the PLC for 3-axis servo motion, plus programmable LED illumination and GigE camera triggering through the HIKROBOT MVS SDK. The Electron frontend polls real hardware state through React Query and renders the gantry as a live React Three Fiber GLB model.',
      },
      {
        heading: 'RAG troubleshooting agent',
        body: 'When the machine faults, an on-device agent built with LangChain + LangGraph and Ollama Phi-3 retrieves from 345 hardcoded error codes embedded in ChromaDB with BGE-base-en-v1.5, an offline manual that answers in plain language on the factory floor.',
      },
    ],
    highlights: [
      '100% local & offline · factory floors don\'t get cloud access',
      'DINOv2 ViT-B/14 + multi-scale CNN decoder, OpenVINO-compiled for Intel iGPU',
      'Raw MC Protocol TCP to a Mitsubishi PLC · 3-axis servo control',
      'Electron desktop app: 49 shadcn/ui components, live 3D gantry viewer',
      'Companion remote-monitoring app for supervisors',
    ],
  },
  {
    id: 'lumin-ai',
    title: 'LUMIN.AI',
    subtitle: 'AI-powered solar plant risk monitoring',
    category: 'ML Platform · GenAI',
    date: '2026-03-05',
    year: 'Mar 2026',
    role: 'ML & GenAI Lead · Winner, Aubergine Track',
    badge: 'Winner · HackAMined (400+ teams)',
    accent: '#d9a441',
    motif: 'gauge',
    summary:
      'Solar inverter risk monitoring built as four independently deployable microservices: a 7-stage ML pipeline predicting 3-class inverter risk, a GenAI layer with RAG and hardened guardrails, a FastAPI inference service, and a real-time Next.js dashboard. Won the Aubergine track at HackAMined 2026, 1st of 400+ teams, Top 5 overall among 2300+ participants.',
    numbers: [
      { value: '183', label: 'Engineered Features' },
      { value: '91.7%', label: 'LLM Eval Score' },
      { value: '4', label: 'Guardrail Layers' },
      { value: '1.0s', label: 'Avg LLM Latency' },
    ],
    tech: ['XGBoost', 'Optuna', 'SHAP', 'FAISS', 'Groq Llama 3.3 70B', 'LangSmith', 'FastAPI', 'Next.js 15', 'Express', 'MySQL · AWS RDS'],
    links: [{ label: 'GitHub', url: 'https://github.com/Neal006/LuMinAI' }],
    story: [
      {
        heading: 'ML pipeline',
        body: '183 rolling-window features across 1h/6h/24h horizons feed an Optuna-tuned XGBoost (40 trials) with walk-forward cross-validation, the honest way to validate time series. Output is 3-class risk (no risk / degradation / shutdown) with SHAP TreeExplainer charts shipped to the dashboard as base64 PNGs, so every prediction is explainable.',
      },
      {
        heading: 'GenAI layer',
        body: 'Groq Llama 3.3 70B won a 3-model ablation of 135 evaluations, 91.7% at 1.0s average versus 21.2s for the runner-up. RAG runs PyMuPDF → 800-word chunks → all-MiniLM-L6-v2 → FAISS. Four hallucination guardrail layers plus LangSmith tracing keep the assistant grounded, and an agentic 8-step workflow drafts maintenance tickets as JSON + ReportLab PDFs.',
      },
      {
        heading: 'Real-time platform',
        body: 'A simulator streams CSV-derived sensor readings every 15 seconds through batch ML inference into MySQL on AWS RDS, surfaced by role-based Next.js dashboards. JWT auth, bcrypt, Zod validation, parameterized queries, and rate limiting throughout.',
      },
    ],
    highlights: [
      '1st place Aubergine track · Top 5 of 400+ teams (2300+ participants)',
      'Model selection by ablation: 135 evaluations across 3 LLMs',
      'Walk-forward CV · no time-series leakage',
      '4-layer hallucination guardrails + LangSmith tracing',
      'Batch inference endpoint scoring 100 inverters per call',
    ],
  },
  {
    id: 'solv-ai',
    title: 'SOLV.ai',
    subtitle: 'Multi-channel voice complaint management',
    category: 'Voice AI · NLP',
    date: '2026-04-18',
    year: 'Apr 2026',
    role: 'Team Leader · Tark Shaastra, LDCE',
    badge: '5 Microservices · Voice Agent FSM',
    accent: '#5c9fae',
    motif: 'waveform',
    summary:
      'An AI complaint-management system for Indian FMCG built as five microservices: an ONNX-accelerated NLP classifier, a Groq-powered GenAI service, streaming speech-to-text, a Twilio voice agent driven by a six-state FSM, and role-based Next.js 16 dashboards. Callers speak; the system classifies, prioritizes, and routes, online or fully offline.',
    numbers: [
      { value: '12ms', label: 'NLP Inference' },
      { value: '96.9%', label: 'LLM Eval Score' },
      { value: '~300ms', label: 'STT Latency' },
      { value: '5', label: 'Specialized Agents' },
    ],
    tech: ['DistilBERT-MNLI', 'MiniLM-L6', 'ONNX + CUDA', 'Faster-Whisper', 'Silero VAD', 'Twilio', 'Groq Llama 3.3 70B', 'Next.js 16', 'Prisma', 'Supabase'],
    links: [{ label: 'GitHub', url: 'https://github.com/Neal006/lakshya-ldce' }],
    story: [
      {
        heading: 'NLP ensemble',
        body: 'A 50/50 weighted ensemble of DistilBERT-MNLI zero-shot and MiniLM-L6 semantic similarity classifies complaints at 12ms per prediction on ONNX + CUDA. VADER handles sentiment; a decision tree assigns priority. Model choice came from a 10-model ablation of 120 API calls, Groq Llama 3.3 70B at 96.9% with 100% JSON compliance.',
      },
      {
        heading: 'Streaming voice',
        body: 'Faster-Whisper Tiny (CTranslate2 INT8/FP16, ~75MB, 4× speedup) transcribes over WebSockets with a 4000ms window and 450ms overlap, gated by Silero VAD in ONNX. Twilio Media Streams feed a six-state FSM orchestrating five specialized agents, with a dual mode: Groq + Edge TTS online (2–3s per turn) or Ollama phi3.5 + Piper ONNX fully offline (4–6s).',
      },
      {
        heading: 'Platform',
        body: 'Next.js 16 with Prisma on Supabase PostgreSQL, NextAuth v5, four role-based dashboards, and GSAP + Lenis motion. Every channel, phone, web, dashboard, lands in the same complaint pipeline.',
      },
    ],
    highlights: [
      'ONNX-accelerated ensemble NLP: 12ms per prediction',
      'Dual-mode voice agent: cloud Groq or fully offline Ollama + Piper',
      '10-model LLM ablation before committing to Groq',
      '6-state FSM with 5 specialized conversation agents',
      'Led the team end-to-end at Tark Shaastra, LDCE',
    ],
  },
  {
    id: 'sentinel',
    title: 'SENTINEL',
    subtitle: 'Privacy-preserving edge AI wellbeing companion',
    category: 'Edge AI · Mental Wellbeing',
    date: '2026-02-28',
    year: 'Feb 2026',
    role: 'Creator',
    badge: 'Fully Offline · Raspberry Pi 5',
    accent: '#7d8fc9',
    motif: 'shield',
    summary:
      'A mental-wellbeing AI companion that runs 100% on a Raspberry Pi 5, no cloud, no telemetry, nothing leaves the device. phi3:mini via Ollama, VADER sentiment fused with FER facial emotion recognition, ChromaDB conversation memory with RAG retrieval, and evidence-based exercises triggered by distress signals. 19 stars on GitHub.',
    numbers: [
      { value: '8.56/10', label: 'Response Quality' },
      { value: '3.68s', label: 'Avg Latency on Pi' },
      { value: '10', label: 'LLMs Benchmarked' },
      { value: '0', label: 'Bytes to the Cloud' },
    ],
    tech: ['Ollama · phi3:mini', 'VADER', 'FER (Keras CNN)', 'OpenCV', 'ChromaDB', 'Flask + SSE', 'Raspberry Pi 5'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/SENTINEL' }],
    story: [
      {
        heading: 'Model selection under constraints',
        body: 'Ten Ollama models were benchmarked across 50 inferences on the Pi itself. qwen2.5 scored higher on quality but needed 4.4GB, phi3:mini won at 2.0GB, 3.68s average latency, and 8.56/10 quality, because a wellbeing companion that swaps to disk isn\'t a companion.',
      },
      {
        heading: 'Emotion fusion',
        body: 'OpenCV frames run through a Keras FER CNN (7 emotions, 0.30 confidence threshold, polled every 2.5s) and fuse with VADER text sentiment in a 10-turn sliding-window emotion engine. The fused signal shapes both the LLM prompt and the exercise triggers, when the rolling average drops below −0.3, one of seven evidence-based exercises offers itself, with a 5-turn cooldown.',
      },
      {
        heading: 'Why offline matters',
        body: 'Mental-health conversations are the most sensitive data a person can produce. SENTINEL\'s answer is architectural, not policy: there is no server, so there is nothing to leak. ChromaDB stores memory locally; Flask serves a single-page UI over the local network with SSE streaming.',
      },
    ],
    highlights: [
      '100% offline on a 4GB Raspberry Pi 5',
      'Empirical model selection: 10 models × 50 inferences on-device',
      'Facial + text emotion fusion with sliding-window smoothing',
      '7 evidence-based exercises with distress-triggered delivery',
      '19★ on GitHub',
    ],
  },
  {
    id: 'devtrack',
    title: 'devtrack',
    subtitle: 'Open-source developer productivity dashboard',
    category: 'Open Source · Founder & Maintainer',
    date: '2026-05-10',
    year: 'May 2026 to Now',
    role: 'Founder & Maintainer',
    badge: 'Community Open Source',
    accent: '#b8976a',
    motif: 'heatmap',
    summary:
      'A self-hostable GitHub productivity dashboard, contribution heatmaps, PR analytics, streaks, and weekly goals, built from scratch and grown into a real open-source community. Now at 320+ stars, 450+ forks, 290+ contributors, and over 1,200 merged pull requests, maintained with CI, Sentry, e2e tests, and a public roadmap.',
    numbers: [
      { value: '320+', label: 'GitHub Stars' },
      { value: '1,200+', label: 'Merged PRs' },
      { value: '450+', label: 'Forks' },
      { value: '290+', label: 'Contributors' },
    ],
    tech: ['Next.js 14', 'TypeScript', 'NextAuth.js', 'Supabase', 'Recharts', 'Playwright', 'Sentry', 'Docker'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/devtrack' }],
    story: [
      {
        heading: 'From side project to community',
        body: 'devtrack started as a personal dashboard and grew into a community open-source project. Running it meant reviewing and merging 1,190+ pull requests, writing contributor docs (CONTRIBUTING, ARCHITECTURE, SECURITY, CODE_OF_CONDUCT), triaging hundreds of issues, and keeping CI green while dozens of first-time contributors shipped in parallel.',
      },
      {
        heading: 'Architecture',
        body: 'No separate backend: Next.js Route Handlers talk to Supabase directly, with GitHub OAuth through NextAuth.js. Contribution data flows from the GitHub REST API into heatmaps and PR analytics rendered with Recharts. Playwright e2e suites, visual regression configs, Sentry on client/edge/server, and Docker + Render/Vercel deploy targets keep it production-grade.',
      },
    ],
    highlights: [
      'Founded and maintain a 320+ star open-source project with 290+ contributors',
      '1,190+ PRs reviewed and merged while keeping CI green',
      'Full OSS hygiene: CI, codecov, e2e + visual tests, security policy',
      'Self-hostable: Docker, Render, and Vercel deployment paths',
    ],
  },
  {
    id: 'keeptrack',
    title: 'KeepTrack',
    subtitle: 'Smart download classifier for Chrome',
    category: 'Open Source · Browser Extension',
    date: '2026-06-27',
    year: 'Jun 2026',
    role: 'Creator',
    badge: 'Zero Telemetry · MV3',
    accent: '#5aa05e',
    motif: 'chips',
    summary:
      'Every file you download makes sense in the moment, two weeks later your Downloads folder is 200 files deep. KeepTrack captures the "keep or toss" decision at download time, when you actually know the answer. It classifies every download as Keep, Temporary, or Ambiguous using file type, filename keywords, and source domain, silently for confident calls, with a gentle prompt only when ambiguous.',
    numbers: [
      { value: '3', label: 'Intent Classes' },
      { value: '30s', label: 'Weekly Review' },
      { value: '0', label: 'Telemetry Events' },
      { value: 'MV3', label: 'Manifest Version' },
    ],
    tech: ['JavaScript', 'Chrome Extensions API', 'Manifest V3', 'chrome.downloads', 'GitHub Pages'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/keeptrack' },
      { label: 'Website', url: 'https://priyanshu-byte-coder.github.io/keeptrack/' },
    ],
    story: [
      {
        heading: 'Capture intent at the source',
        body: 'The insight: classification is easy at download time and impossible two weeks later. KeepTrack hooks chrome.downloads, scores each file on type, filename keywords, and source domain, and only interrupts for genuinely ambiguous cases, high-confidence decisions happen silently.',
      },
      {
        heading: 'Respectful by design',
        body: 'A weekly 30-second review popup surfaces expiring temporary files so nothing important disappears. Everything is local: no accounts, no servers, no analytics. The entire behavior is auditable in the open-source repo.',
      },
    ],
    highlights: [
      'Classifies at download time · keep / temporary / ambiguous',
      'Silent for confident calls; notifies only when unsure',
      'Weekly 30-second expiring-files review',
      '100% local, zero telemetry, fully open source',
    ],
  },
  {
    id: 'lunar-ice',
    title: 'Lunar Ice Detection',
    subtitle: 'Mapping water-ice on the Moon from orbital data',
    category: 'Space Tech · Remote Sensing',
    date: '2026-06-15',
    year: 'Jun 2026',
    role: 'ML Engineer · ISRO BAH (PS-8)',
    badge: 'ISRO Bharatiya Antariksh Hackathon',
    accent: '#9aa7c7',
    motif: 'spectral',
    summary:
      'Built for Problem Statement 8 of the ISRO Bharatiya Antariksh Hackathon 2026: detecting probable water-ice deposits on the lunar surface from orbital remote-sensing data. The pipeline processes Chandrayaan mission data products, engineers spectral and terrain features from permanently shadowed regions, and trains ML models to map ice probability across the lunar poles.',
    numbers: [
      { value: 'PS-8', label: 'ISRO Problem Stmt' },
      { value: '3★', label: 'GitHub Stars' },
      { value: 'PSR', label: 'Target Regions' },
    ],
    tech: ['Python', 'Remote Sensing', 'Geospatial ML', 'Chandrayaan Data', 'NumPy · Pandas', 'Scikit-learn'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/bah-2026-lunar-ice' }],
    story: [
      {
        heading: 'The mission',
        body: 'Water-ice in the Moon\'s permanently shadowed regions (PSRs) is the key resource for sustained lunar presence, drinking water, oxygen, rocket fuel. ISRO\'s BAH 2026 PS-8 asks teams to turn orbital instrument data into actionable ice-probability maps.',
      },
      {
        heading: 'The pipeline',
        body: 'Chandrayaan data products are preprocessed into aligned raster stacks; spectral signatures, illumination models, and terrain derivatives become features; ML classifiers score ice probability per region with the class imbalance and label sparsity that make planetary science ML genuinely hard.',
      },
    ],
    highlights: [
      'National-level ISRO hackathon problem statement',
      'Real Chandrayaan mission data · not synthetic',
      'Geospatial feature engineering over permanently shadowed regions',
    ],
  },
  {
    id: 'mzhub',
    title: 'MZHub',
    subtitle: 'Enterprise marketing site for an AI spiritual-tech platform',
    category: 'Freelance · Production Web',
    date: '2025-12-03',
    year: 'Dec 2025',
    role: 'Full-Stack Developer (Freelance)',
    badge: 'Shipped to Production · Azure',
    accent: '#a67ab8',
    motif: 'orbit',
    summary:
      'A production marketing website for MZHUB Faithtech\'s AI spiritual-tech platform, Next.js 14 App Router with static generation, Three.js 3D backgrounds, GSAP scroll choreography, an MDX blog, automated contact forms with email notifications, and deployment on Azure App Service. Freelance work delivered end-to-end: design implementation to production ops.',
    numbers: [
      { value: 'SSG', label: 'Rendering' },
      { value: '3D', label: 'Three.js Scenes' },
      { value: 'MDX', label: 'Blog Engine' },
    ],
    tech: ['Next.js 14', 'Three.js', 'GSAP', 'Framer Motion', 'MDX', 'shadcn/ui', 'Azure App Service'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/mzhub' }],
    story: [
      {
        heading: 'Client work, production standards',
        body: 'Static generation with a dynamic sitemap for SEO, Three.js scenes tuned to stay smooth on mid-range phones, GSAP scroll animations that respect prefers-reduced-motion, and an MDX pipeline the client can publish to without a developer. Contact forms trigger automated email notifications.',
      },
    ],
    highlights: [
      'Delivered solo, end-to-end, on a freelance contract',
      'Deployed and operated on Azure App Service',
      'MDX blog the client updates independently',
    ],
  },
  {
    id: 'tokenscope',
    title: 'TokenScope',
    subtitle: 'Unified AI token-usage monitoring on the desktop',
    category: 'Desktop App · Developer Tool',
    date: '2026-05-06',
    year: 'May 2026',
    role: 'Creator',
    badge: 'Cross-Platform Electron',
    accent: '#b8976a',
    motif: 'terminal',
    terminal: [
      '$ tokenscope --scan',
      'discovering keys … 4 config files found',
      '  anthropic  ✓ keychain    openai  ✓ keychain',
      '  groq       ✓ keychain    mistral ✓ keychain',
      'usage this month: 4.2M tokens across 6 providers',
    ],
    summary:
      'A cross-platform Electron app that auto-discovers AI API keys from local config files and unifies token usage monitoring across Anthropic, OpenAI, Groq, Mistral, Cohere, and Together AI, plus Google OAuth for a Gemini card. Keys never touch plaintext storage: everything goes through the OS keychain (Windows Credential Manager / macOS Keychain) via keytar.',
    numbers: [
      { value: '6', label: 'Providers Unified' },
      { value: 'OS', label: 'Keychain Storage' },
      { value: 'Auto', label: 'Key Discovery' },
    ],
    tech: ['Electron', 'React', 'Zustand', 'keytar', 'OAuth 2.0'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/token_counter' }],
    story: [
      {
        heading: 'Security-first design',
        body: 'API keys are the crown jewels of a developer\'s machine. TokenScope discovers them from config files but immediately moves them into the OS credential vault, the renderer process never sees a raw key. Usage polling happens in the main process with per-provider adapters.',
      },
    ],
    highlights: [
      'Auto-discovery of API keys from local config files',
      'OS-native keychain storage · no plaintext keys anywhere',
      '6 providers in one dashboard + Gemini via Google OAuth',
    ],
  },
  {
    id: 'imc-prosperity',
    title: 'IMC Prosperity',
    subtitle: 'Algorithmic trading strategies & custom backtester',
    category: 'Quant · Competition',
    date: '2026-04-15',
    year: '2026',
    role: 'Quant Developer · Team Prosperity-Fantastics',
    badge: 'IMC Prosperity 5',
    accent: '#ae5c6c',
    motif: 'ticker',
    summary:
      'Competition strategies for IMC Prosperity 5: EMERALDS ran a dynamic undercutting market maker exploiting 7+ point spreads from L1 orderbook data; TOMATOES traded mean reversion on a measured −0.44 tick autocorrelation with orderbook-imbalance-adjusted fair value and an inventory-skew spring. All validated on a custom local backtester replaying historic log data.',
    numbers: [
      { value: '−0.44', label: 'Tick Autocorrelation' },
      { value: '7+', label: 'Point Spreads (MM)' },
      { value: '2', label: 'Live Strategies' },
    ],
    tech: ['Python', 'Market Making', 'Mean Reversion', 'Orderbook Imbalance', 'Backtesting'],
    links: [],
    story: [
      {
        heading: 'Strategy design',
        body: 'EMERALDS undercut the best bid/ask dynamically, capturing wide spreads while managing inventory. TOMATOES measured a −0.44 one-tick autocorrelation, statistically meaningful mean reversion, and traded it with fair value adjusted by orderbook imbalance, plus an inventory spring that skews quotes to unwind positions.',
      },
      {
        heading: 'Backtest before belief',
        body: 'A custom backtester replayed the competition\'s historic log data tick by tick, so every parameter change was validated against real market microstructure rather than intuition.',
      },
    ],
    highlights: [
      'Two production strategies traded live in competition',
      'Statistical edge measured, not assumed: −0.44 autocorrelation',
      'Custom tick-replay backtester built from scratch',
    ],
  },
  {
    id: 'bloom',
    title: 'bloom',
    subtitle: 'AI mental-health companion with crisis detection',
    category: 'GenAI · Full-Stack',
    date: '2026-05-07',
    year: 'May 2026',
    role: 'Creator',
    badge: '4-Layer Crisis Detection',
    accent: '#c47ba0',
    motif: 'shield',
    summary:
      'A full-stack mental-health web app: Groq LLaMA 3.3 70B streaming chat (8B fallback on rate limits), RAG memory over pgvector, guided exercises with distress scoring, and an admin analytics dashboard. The core engineering: a four-layer crisis detection system that catches at-risk conversations without false-positive fatigue.',
    numbers: [
      { value: '4', label: 'Crisis Layers' },
      { value: '≥0.72', label: 'RAG Threshold' },
      { value: '7', label: 'DB Tables · Full RLS' },
      { value: '20/min', label: 'Rate Limit (Chat)' },
    ],
    tech: ['Next.js 16', 'Groq API', 'Supabase + pgvector', 'Transformers.js', 'Upstash Redis', 'Framer Motion 12'],
    links: [{ label: 'GitHub', url: 'https://github.com/Priyanshu-byte-coder/bloom' }],
    story: [
      {
        heading: 'Crisis detection, layered',
        body: 'Layer 1: keyword scan across 40+ terms in three severity buckets. Layer 2: parallel LLM classification of every message. Layer 3: dynamic system-prompt injection that shifts the model into crisis-response mode. Layer 4: a crisis_events audit table. Resources like the 988 Lifeline surface immediately when triggered.',
      },
      {
        heading: 'Memory & safety rails',
        body: 'Transformers.js embeds client-side with all-MiniLM-L6-v2; pgvector cosine search retrieves top-6 memories above a 0.72 threshold with an HNSW index. Row-level security on all seven tables, server-side key management, and Upstash Redis rate limiting (20 chat req/min, global 100/hr).',
      },
    ],
    highlights: [
      '4-layer crisis detection: keywords + LLM + prompt injection + audit log',
      'RAG memory: client-side embeddings, pgvector HNSW search',
      'RLS on every table; zero keys in the client',
    ],
  },
];

export const PROJECT_BY_ID: Record<string, ProjectDetail> = Object.fromEntries(
  PROJECT_DETAILS.map((p) => [p.id, p]),
);

/** Newest first, drives the All Projects index and the next-project chain. */
export const PROJECTS_CHRONO: ProjectDetail[] = [...PROJECT_DETAILS].sort(
  (a, b) => b.date.localeCompare(a.date),
);

export function nextProject(id: string): ProjectDetail {
  const i = PROJECTS_CHRONO.findIndex((p) => p.id === id);
  return PROJECTS_CHRONO[(i + 1) % PROJECTS_CHRONO.length];
}
