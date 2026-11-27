import { ACHIEVEMENTS, CERTIFICATIONS, SKILL_CATEGORIES } from '../data';
import { useInView } from '../lib/hooks';
import { Logo, techIcon } from '../components/Logo';
import './Proof.css';

const ORG: Record<string, string> = {
  'UNIHACK 2026 Winner': 'fav-unilog',
  'HackAMined Winner': 'fav-nirma',
  'Merged by Linus Torvalds': 'gh-torvalds',
  'National Rank #4': 'fav-mitsubishi',
  'FARAWAY International Finalist': 'fav-zuup',
  'IEEE Publication': 'fav-ieee',
  'CodeAdda Premier': 'fav-codeforces',
};
const CERT: Record<string, string> = { Udemy: 'fav-udemy' };

const STAMP: Record<string, string> = {
  'UNIHACK 2026 Winner': 'Winner',
  'HackAMined Winner': '1st',
  'Merged by Linus Torvalds': 'Merged',
  'National Rank #4': 'Rank 4',
  'FARAWAY International Finalist': 'Finalist',
  'IEEE Publication': 'Published',
  'Reliance Foundation Scholar': 'Scholar',
  'CodeAdda Premier': '1st',
};

function Stamps() {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`stamps ${inView ? 'hit' : ''}`}>
      {ACHIEVEMENTS.map((a, i) => (
        <article
          key={a.title}
          className="stamp-card"
          data-cursor="STAMP"
          style={{ ['--i' as string]: i, ['--r' as string]: `${((i * 37) % 13) - 6}deg` }}
          onClick={(e) => {
            const card = e.currentTarget;
            card.classList.remove('again');
            void card.offsetWidth;
            card.classList.add('again');
          }}
        >
          <span className="stamp" aria-hidden="true"><span>{STAMP[a.title] ?? 'Noted'}</span></span>
          <h3>{ORG[a.title] && <Logo id={ORG[a.title]} size={26} />}{a.title}</h3>
          <p>{a.desc}</p>
        </article>
      ))}
    </div>
  );
}

export function Proof() {
  return (
    <section id="proof" className="sec proof">
      <div className="sec-head">
        <span className="sec-num mono">06 / Proof sheet</span>
        <p className="sec-kicker">Things other people signed off on: juries, reviewers, maintainers, an IEEE editor.</p>
        <h2 className="sec-title">Stamped <em>&amp; approved</em></h2>
      </div>

      <Stamps />

      <div className="papers">
        <a className="paper" href="https://ieeexplore.ieee.org/document/11359621" target="_blank" rel="noreferrer" data-cursor="READ">
          <span className="paper-kind mono">Published · IEEE Sensors Letters · 2026</span>
          <h3 className="paper-title">Robotic Arm Fault Detection using CatBoost Classifier</h3>
          <p className="paper-abs">
            Predictive fault detection on the CASPER robotic-arm dataset. CatBoost outperformed SVM,
            logistic regression, naive Bayes and QDA baselines on every metric.
          </p>
          <div className="paper-nums">
            <div><b>97.20%</b><span className="mono">accuracy</span></div>
            <div><b>0.9718</b><span className="mono">F1 score</span></div>
            <div><b>100+</b><span className="mono">full-text views</span></div>
          </div>
          <span className="paper-go mono">IEEE Xplore ↗</span>
        </a>
        <a className="paper wip" href="https://github.com/Priyanshu-byte-coder/dti-india" target="_blank" rel="noreferrer" data-cursor="CODE">
          <span className="paper-kind mono">Still in the tray · working paper · Nirma University</span>
          <h3 className="paper-title">Digital Task Intensity of Indian Occupations, measured with LLMs</h3>
          <p className="paper-abs">
            An LLM scores 3,450 NCO-2015 occupation descriptions on five digital dimensions, checked against
            human coders and O*NET, then merged onto PLFS workers to study wage premiums and inequality.
            Scored with Qwen 14B and Llama 8B on the PARAM Shavak supercomputer, zero failed calls.
          </p>
          <span className="paper-go mono">Code on GitHub ↗</span>
        </a>
      </div>

      <div className="reagents">
        <h3 className="reagents-title mono">Reagent shelf · what the prints are made with</h3>
        <div className="shelf">
          {Object.entries(SKILL_CATEGORIES).map(([cat, items], i) => (
            <div key={cat} className="bottle">
              <div className="bottle-label">
                <span className="mono">Nº {i + 1}</span>
                <h4>{cat}</h4>
              </div>
              <ul>
                {items.map((s) => {
                  const ic = techIcon(s);
                  return <li key={s}><span>{ic && <Logo id={ic} size={15} />}{s}</span></li>;
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="certs">
          {CERTIFICATIONS.map((c) => (
            <a key={c.title} href={c.link} target="_blank" rel="noreferrer" className="cert">
              <span className="mono"><Logo id={CERT[c.org] ?? 'fav-coursera'} size={18} /> Certified · {c.org}</span>
              <span className="cert-t">{c.title}</span>
              <b>{c.score}</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
