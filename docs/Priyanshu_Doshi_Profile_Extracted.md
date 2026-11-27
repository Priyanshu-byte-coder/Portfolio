# Priyanshu Doshi - Profile

Current-state summary of who I am, what I'm doing, and what I've shipped. Last updated: 27 November 2026. Experience and achievements from `resume/master/main_best.pdf`; GitHub figures verified against the live GitHub API on 27 Nov 2026.

## Basic Identity

- Name: Priyanshu Doshi
- Title: AI & Machine Learning Engineer
- Tagline: Building intelligent systems end-to-end — from industrial computer vision and edge AI to full-stack platforms with GenAI.
- Personal line: "I teach machines how to think while I'm still figuring out how to get 8 hours of sleep."

## Contact

- Email: doshipriyanshu3@gmail.com
- Phone: +91 9549926195
- Location: Ahmedabad, Gujarat, India
- LinkedIn: https://www.linkedin.com/in/priyanshu-doshi-21a54230a/
- GitHub: https://github.com/Priyanshu-byte-coder (64 followers, 86 public repos, joined Sep 2024)
- Portfolio: https://priyanshudoshi.netlify.app/ (canonical)
- Old portfolio URL, being retired: https://portfolio-eta-gilt-84.vercel.app/
- X: https://x.com/Priyanshu_26_11
- Instagram: https://www.instagram.com/priyyannshoo/
- LeetCode: https://leetcode.com/u/Priyanshu_doshi/ (200+ problems solved)

## Current State (November 2026)

- **SDE Intern, Platform & AI Infrastructure — Office of the CTO, Valura.ai** (remote, since Aug 2026) — current role. Internal engineering tooling for a regulated fintech; owns the merge gate and release pipeline.
- Previously AI/ML Engineer Intern at **Velino AI** (remote, Jun–Aug 2026) — shipped 5 products across voice AI and web.
- Creator & maintainer of **contextrot** — open-source CLI measuring coding-agent degradation; **22,700+ PyPI downloads, 146+ stars** (154 live on 27 Nov).
- Founder & maintainer of **devtrack** — **317+ stars, 445+ forks, 288+ contributors; reviewed and merged 1,194+ PRs** (live 27 Nov: 321★, 451 forks, 1,243 merged PRs).
- **Patch merged by Linus Torvalds** (torvalds/GuitarPedal #28): "Looks sane, merged."
- **Upstream merges:** PyTorch (4 into core), CNCF (5: Jaeger, OpenTelemetry, Kubeflow), TensorFlow, Keras, VS Code, PyTorch Lightning.
- **Hackathons 2026:** Winner UNIHACK 2026 (Unilog), Winner HackAMined (Aubergine track), National Rank 4 Mitsubishi Electric Cup, International Finalist FARAWAY (ZUUP) with HelioOps.
- **IEEE-published** — Robotic Arm Fault Detection paper in IEEE Sensors Letters, 100+ full-text views on IEEE Xplore.
- Vice Chair, ACM Student Chapter at Nirma University.
- B.Tech AI/ML student, 3rd year (from July 2026).

## Summary

I work at the intersection of AI, software engineering, and product: industrial computer vision on real factory hardware, privacy-first edge AI on Raspberry Pi, voice agents over live phone calls, GenAI platforms with hardened guardrails, evidence-grounded LLM extraction, internal engineering tooling for a regulated fintech, and open-source developer tools with real adoption. I own products end-to-end — design, build, deploy, maintain — and I validate choices empirically (model ablations, walk-forward CV, on-device benchmarks) rather than by default.

## Education

- Institute of Technology, Nirma University
- B.Tech in Artificial Intelligence and Machine Learning
- Duration: Jul 2024 - Jul 2028
- CGPA: 8.65 / 10.0
- Class XII (Science): 96.7% | 99.1 percentile | Gujarat Rank 160

## Experience

### SDE Intern, Platform & AI Infrastructure - Office of the CTO, Valura.ai

- (Title on the main_best resume: Engineering Intern, Office of the CTO. Work spans release engineering, AI bots/agents, LLM infrastructure, code quality and security — per Internship-Report-Priyanshu-Doshi-Aug-Nov-2026.pdf.)

- Duration: Aug 2026 - Present
- Type: Remote
- Built internal engineering tooling for a regulated fintech (UAE, India):
  - Code-quality system scoring **26 services (1.56M lines)**.
  - **AI agents that test and fix pull requests.**
  - **LLM gateway serving 28 models with 0 failures at 100 concurrent requests.**
- Owned the merge gate and release pipeline and fixed security exposures.
- **118 PRs authored, 102 merged; involved in 1,086 PRs across the org.**

### AI/ML Engineer Intern - Velino AI

- Duration: Jun 2026 - Aug 2026
- Type: Remote
- Resume line: shipped 5 products — a self-hosted voice pipeline (Silero VAD, faster-whisper, Groq, TTS) on a FastAPI streaming-WebSocket server, two Gemini Live + Pipecat agents, and brand monitoring with 5 OAuth 2.0 integrations.
- The five:
  - **OmniVoice Voice Bot** — self-hosted voice pipeline (browser mic → WebSocket → Silero VAD → faster-whisper STT → Groq LLM → OmniVoice TTS), FastAPI TTS server with streaming endpoints, GPU concurrency benchmarking, voice cloning from reference audio. No per-minute API cost for STT/TTS.
  - **Salesnix** — marketing site + dashboard frontend (Next.js/TypeScript): v2 landing page, mobile-responsive layout, dashboard + call-logs pages wired to backend API, Cloudflare Pages/Netlify deploys.
  - **Reputation Shield (Sociafy feature)** — brand monitoring added to existing product: source fetchers (Google News RSS, Hacker News, Wikipedia, Reddit OAuth2, X search), keyword sentiment scorer (crisis/negative/neutral/positive + severity), OpenAI/Groq reply drafting, approve→publish flow, cron scanning. Drizzle/Postgres, Clerk auth.
  - **Gauri** — real-estate voice agent (Gemini Flash Live + Pipecat + Silero VAD, 10 n8n webhook tool calls, qualification/booking system prompt).
  - **Flash/"Priya"** — FMCG/retail order-taking voice agent (Gemini Live + Pipecat, catalog/order/lead tools, Supabase order storage).

### Artificial Intelligence Engineer - Team CON-SOL-E

- Duration: Jan 2026 - Mar 2026
- Type: Full-time, on-site (Ahmedabad)
- RAG-based intelligent agents for real-world problem statements; web, WebAR, and app experiences; ideation to prototype deployment.
- National Rank 4 at Mitsubishi Electric Cup (Spectra Scan).

### Full Stack Developer Intern - MZHUB Faithtech

- Duration: Dec 2025
- Type: Remote | Site: https://www.mzhub.in/
- Shipped a production Next.js platform on Azure App Service with automated email notifications. Production-ready business website in Next.js; responsive scalable frontend; automated contact form with email notifications; deployed on Microsoft Azure App Service.

### AI/ML Intern - Elevate Labs

- Duration: May 2025 - Jun 2025
- Type: Remote | Top-performing intern (not on main_best resume; still shown on portfolio)
- End-to-end NLP and Computer Vision pipelines: preprocessing, feature engineering, training, evaluation. PyTorch, TensorFlow, Scikit-learn.

### Vice Chair - ACM Student Chapter, Nirma University

- Duration: Nov 2025 - Present (per main_best resume; earlier docs said Sep 2025)
- Led technical workshops, hackathons, and industry events impacting 500+ students; organized seminars on emerging AI and ethical AI practices.

## Open Source

45 merged PRs in repositories he does not own (GitHub search, 27 Nov 2026), plus 4 PyTorch commits landed via pytorchmergebot.

### Projects I own

- **contextrot** (creator/maintainer) — Python CLI that measures where your coding agent starts degrading from your own local session transcripts. 5 failure signals correlated with context fill; verdict-first reports with confidence intervals and prescriptions. 100% local, zero-config (`uvx contextrot`). **22,700+ PyPI downloads, 154 stars**, MIT. https://github.com/Priyanshu-byte-coder/contextrot
- **devtrack** (founder/maintainer) — self-hostable GitHub productivity dashboard grown into a community open-source project; GSSoC 2026 participating project. **321 stars, 451 forks, 1,243 merged PRs, 298 contributors** (live, 27 Nov 2026; resume: 317 / 445 / 1,194 reviewed+merged / 288), MIT. Full OSS hygiene: CI, codecov, Playwright e2e + visual tests, Sentry, security policy. https://github.com/Priyanshu-byte-coder/devtrack
- **KeepTrack** (creator) — Chrome MV3 extension capturing "keep vs temporary" download intent at download time. Zero telemetry, fully local. https://github.com/Priyanshu-byte-coder/keeptrack
- **Veritas** (UNIHACK 2026 winner) — grounded product intelligence; every attribute cites its source sentence. https://github.com/Priyanshu-byte-coder/veritas-product-intelligence
- **baaki** (Razorpay AI Buildathon 2026) — payment settlement reconciliation that tracks rupees actually recovered. https://github.com/Priyanshu-byte-coder/baaki
- **Prahari** (Gujarat Police SENTINEL 2026 CCTV hackathon) — cross-camera vehicle tracking. https://github.com/Priyanshu-byte-coder/prahari
- **Vouch** (Threws Odyssey 2026) — open research-integrity / citation screener. https://github.com/Priyanshu-byte-coder/vouch
- **HelioOps** (FARAWAY by ZUUP 2026 — International Finalist) — cited, machine-verified space-weather advisories for aviation, grid, maritime and telecom operators. https://github.com/Priyanshu-byte-coder/HelioOps
- **Airlock** (Vultr: Agent Rush, Team Beyonders) — sandboxed accounts-payable AI agent; 40/40 outcome accuracy, 22/22 attacks caught. https://github.com/Viranshul-P/vultr-agent-rush
- **Thirst** (team project) — water-aware GPU job scheduler with signed receipts; on PyPI. https://github.com/Neal006/Thirst
- **nobrain** (creator, Jul 2026) — developmental spiking neural network: a genetically-specified but experientially-naive newborn brain that grows adult structure through experience. https://github.com/Priyanshu-byte-coder/nobrain

### Merged upstream

- **torvalds/GuitarPedal #28** — **merged by Linus Torvalds personally** (28 Jul 2026). Fixed a dropped pot update when an effect is bypassed: the audio core retired the pot sequence number even when it skipped `->init()`, so coefficients were never recomputed on re-enable — turning "skip" into "drop". 16-comment review thread. https://github.com/torvalds/GuitarPedal/pull/28
- **pytorch/pytorch** — 4 PRs landed in core: `[amp] Add __all__ to torch.amp` (#183274), `[BE] Fix B018 useless-expression violations` (#183273), `[Docathon] Convert rST stubs to MyST Markdown` (#183279), `nn: add missing memory_format overload to Module.to()` (#185117, Aug 2026).
- **CNCF (5 merged):** jaegertracing/jaeger #9275 (order `get_span_names` entries by span kind), jaegertracing/jaeger-ui #4358 (drop `_get` from SpanTreeOffset hover handlers), open-telemetry/opentelemetry-go-compile-instrumentation #1027 (record penalties on OpenAI completion requests), kubeflow/mcp-server #486 (return tool parameters from `find_tools` in semantic mode) and #557 (tell agents how to reach tools in progressive/semantic mode).
- **microsoft/vscode #316396** — terminal: clip tab description text when panel is in text mode (Nov 2026).
- **Lightning-AI/pytorch-lightning #21717** — fix `ModelPruning` iterative reuse RuntimeError on non-leaf tensors (merged 27 Nov 2026; newer than the resume).
- **tensorflow/tensorflow #118322** — fixed `tf.signal.idct` docstring: the `n` parameter is supported.
- **keras-team/keras #23329** — raise `ValueError` for out-of-bounds axis in `LayerNormalization.build()`.

### Open upstream (in review)

microsoft/vscode (3: terminal file-drop escaping, SCM gutter width, terminal tab clipping) · scikit-image (2: MAD formula in `_sigma_est_dwt`, integer LAB rescaling in `lab2rgb`) · supabase (2) · mlflow (`ON DELETE CASCADE` on trace/logged-model FKs) · scipy (DCT-I validation) · Lightning-AI/pytorch-lightning (`ModelPruning` non-leaf tensor RuntimeError) · AOSSIE-Org/Ell-ena (4)

## Research and Publication

### Robotic Arm Fault Detection using CatBoost Classifier

- Publication: IEEE Sensors Letters (2026)
- Paper: https://ieeexplore.ieee.org/document/11359621
- Metrics: 97.20% accuracy, 0.9718 F1 score
- **100+ full-text views on IEEE Xplore**
- Predictive industrial fault detection on the CASPER robotic arm dataset; outperformed SVM, Logistic Regression, Naive Bayes, and QDA baselines across all evaluation metrics.

### Digital Task Intensity of Indian Occupations (in progress)

- LLM scoring of 3,450 NCO-2015 occupation descriptions on five digital dimensions, validated against human coders and O*NET, merged onto PLFS for wage-premium and inequality analysis.
- Scored with Qwen 14B and Llama 8B on the PARAM Shavak supercomputer (0 failed calls).
- Code: https://github.com/Priyanshu-byte-coder/dti-india

## Flagship Projects

(Full detail in projects.md.)

- **contextrot** — context-rot analytics for coding agents. 22,700+ PyPI downloads.
- **Veritas** — grounded product intelligence for industrial commerce; fabrications 12 → 1 via quote re-location checks. Winner, UNIHACK 2026 (Unilog).
- **Spectra Scan** — automated paint defect detection on a 2m³ CNC gantry; DINOv2 + OpenVINO sub-500ms offline inference; Mitsubishi PLC control. National Rank #4, Mitsubishi Electric Cup.
- **LUMIN.AI** — solar plant risk monitoring: Optuna-tuned XGBoost + SHAP, Groq GenAI layer with 4-layer guardrails. Winner, Aubergine track, HackAMined 2026 (Top 5 of 400+ teams). 7-stage XGBoost pipeline; Groq Llama 3.3 70B chosen by 3-model ablation (1.0s vs 21.2s).
- **SOLV.ai** — multi-channel voice complaint management: ONNX ensemble NLP (12ms), Faster-Whisper STT, Twilio voice agent FSM. Team leader, Tark Shaastra LDCE.
- **SENTINEL** — fully offline mental-wellbeing companion on Raspberry Pi 5; phi3:mini chosen via 10-model on-device benchmark. 19★.
- **bloom** — mental-health web app with 4-layer crisis detection and pgvector RAG memory.
- **Lunar Ice Detection** — ISRO Bharatiya Antariksh Hackathon 2026 (PS-8), water-ice mapping from Chandrayaan data.
- **HelioOps** — space-weather advisories; International Finalist, FARAWAY by ZUUP 2026.
- **baaki**, **Prahari**, **Vouch**, **Airlock**, **Thirst** — 2026 hackathon/team builds, see projects.md.
- **KeepTrack**, **devtrack**, **TokenScope**, **MZHub**, **IMC Prosperity** — see projects.md.

## Achievements

- Winner - UNIHACK 2026 National Hackathon by Unilog (2026) — Veritas
- Winner - HackAMined National Hackathon 2026: 1st in Aubergine track, Top 5 of 400+ teams (2300+ participants)
- National Rank 4 - Mitsubishi Electric Cup, 6th Edition (2026): national Factory Automation competition, Team CON-SOL-E
- International Finalist - FARAWAY hackathon by ZUUP (2026): Top 100 of 11,000+ registrations, 12+ countries — HelioOps
- Patch merged by Linus Torvalds - torvalds/GuitarPedal #28 (Jul 2026)
- IEEE Publication - IEEE Sensors Letters 2026 (100+ full-text views)
- Reliance Foundation Undergraduate Scholar (2025), awarded for academic excellence
- Winner - CodeAdda Premier League (Codeforces), Apr 2025 (1st among 200+ participants)
- LeetCode: 200+ problems solved

## Positions of Responsibility

- Vice Chair, ACM Student Chapter, Nirma University (Nov 2025 - Present): led workshops and hackathons for 500+ students.
- AI Engineer, Team CON-SOL-E (Jan 2026 - Mar 2026)

## Skills

### Languages

Python · C++ · C · TypeScript · JavaScript · SQL · HTML · CSS

### ML & Vision

PyTorch · TensorFlow · Keras · Scikit-learn · CatBoost · XGBoost · Optuna · SHAP · OpenCV · DINOv2 · ONNX · OpenVINO · Faster-Whisper · NumPy · Pandas · Computer Vision · NLP

### GenAI & LLMs

LangChain · LangGraph · RAG · FAISS · ChromaDB · pgvector · Ollama · Groq · Gemini Live · SentenceTransformers · Transformers.js · LangSmith · Hallucination Guardrails · Prompt Engineering · Agentic Workflows

### Web & Realtime

React · Next.js · Node.js · Express.js · FastAPI · Flask · Electron · Prisma · Drizzle · WebSockets · WebRTC (Pipecat) · Twilio · n8n · Chrome Extensions (MV3) · Tailwind CSS · GSAP · Three.js · Streamlit

### Infra & Data

Supabase · PostgreSQL · MySQL · Upstash Redis · AWS · AWS RDS · Azure · GCP · Docker · Modal · Vercel · Netlify/Cloudflare Pages · Git · GitHub · GitHub Actions · CI/CD · Jupyter

### Soft Skills

Team Collaboration · Leadership · Problem Solving · Communication · Project Management

## Certifications

- Supervised Machine Learning - DeepLearning.AI (Stanford) / Coursera — 99.83% — https://www.coursera.org/account/accomplishments/verify/XAJRZO7BC5FV
- PyTorch for Deep Learning Bootcamp - Udemy — 95.4% — https://www.udemy.com/certificate/UC-b6ce5ecb-878e-47f8-b575-30da33db7cca/

## Portfolio-Specific Details

- Site: https://priyanshudoshi.netlify.app/ — dedicated pages per project at /projects/:id, JARVIS chatbot at /chat. Resume download (/resume.pdf) = main_best.pdf.
- Stats strip: 2+ years experience, 1 IEEE paper, 8.65 CGPA, 200+ LC problems.
- Relevant coursework: Machine Learning, Deep Learning, Neural Networks, Computer Vision, NLP, DSA, DBMS, Operating Systems, Computer Networks, Linear Algebra, Probability & Statistics, Python.

## Notes

- This file is the single source of truth for profile facts; projects.md holds full per-project detail. Both feed the portfolio chatbot knowledge base (src/knowledge/context.ts).
