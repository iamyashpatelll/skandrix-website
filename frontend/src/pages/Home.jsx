import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const css = `
.skh{--ink:#0a0a0a;--muted:#5f6368;--soft:#f6f6f7;--line:#e7e7ea;--max:1180px;--radius:22px;
  background:#fff;color:var(--ink);line-height:1.55;overflow:hidden;hyphens:none;-webkit-hyphens:none}
.skh *{box-sizing:border-box}
.skh a{color:inherit;text-decoration:none}
.skh .wrap{width:min(var(--max),calc(100% - 44px));margin:auto}
.skh h1,.skh h2,.skh h3{font-weight:800}

/* Buttons */
.skh .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:999px;padding:13px 20px;font-weight:700;font-size:13px;transition:transform .25s ease,box-shadow .25s ease,background .25s ease,border-color .25s ease;border:1px solid transparent}
.skh .btn-primary{background:#0a0a0a;color:#fff}
.skh .btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.18)}
.skh .btn-secondary{border-color:#d6d6da;color:#0a0a0a;background:#fff}
.skh .btn-secondary:hover{border-color:#0a0a0a;transform:translateY(-2px)}
.skh .on-dark .btn-primary{background:#fff;color:#0a0a0a}
.skh .on-dark .btn-primary:hover{box-shadow:0 10px 24px rgba(255,255,255,.15)}

/* Scroll reveal */
.skh .rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.skh .rv.in{opacity:1;transform:none}
.skh .rv-d1{transition-delay:.08s}.skh .rv-d2{transition-delay:.16s}.skh .rv-d3{transition-delay:.24s}
.skh .rv-d4{transition-delay:.32s}.skh .rv-d5{transition-delay:.4s}
@media (prefers-reduced-motion:reduce){.skh .rv{opacity:1;transform:none;transition:none}.skh *{animation:none!important}}

/* Hero: fills one screen below the fixed header */
.skh .hero{position:relative;min-height:100vh;display:flex;align-items:center;padding:96px 0 40px;
  background:radial-gradient(ellipse at 80% 40%,#f1f1f3,transparent 45%),linear-gradient(180deg,#fff 0%,#fafafa 100%)}
.skh .hero:before{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(#0000000a 1px,transparent 1px),linear-gradient(90deg,#0000000a 1px,transparent 1px);
  background-size:56px 56px;mask-image:radial-gradient(ellipse at 70% 45%,#000 10%,transparent 65%);-webkit-mask-image:radial-gradient(ellipse at 70% 45%,#000 10%,transparent 65%)}
.skh .hero-grid{position:relative;display:grid;grid-template-columns:1.25fr .75fr;align-items:center;gap:40px}
.skh .eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--ink);font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:800}
.skh .eyebrow:before{content:"";width:22px;height:1px;background:currentColor}
.skh h1{font-size:clamp(34px,3.7vw,52px);line-height:1.06;letter-spacing:-.045em;margin:16px 0 16px;max-width:760px}
.skh h1 .hl{color:#9a9aa0}
.skh .hero-sub{font-size:clamp(20px,2.1vw,27px);letter-spacing:-.03em;margin:0 0 12px}
.skh .hero-copy{font-size:16px;color:var(--muted);max-width:600px;line-height:1.65;margin:0}
.skh .hero-3{font-size:clamp(28px,3.2vw,40px);margin:20px 0 2px;letter-spacing:-.04em}
.skh .hero-tag{font-size:13px;color:var(--muted);margin:0}
.skh .hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.skh .hero-in > *{animation:skh-up .8s cubic-bezier(.2,.7,.2,1) both}
.skh .hero-in > *:nth-child(2){animation-delay:.08s}.skh .hero-in > *:nth-child(3){animation-delay:.16s}
.skh .hero-in > *:nth-child(4){animation-delay:.24s}.skh .hero-in > *:nth-child(5){animation-delay:.32s}
.skh .hero-in > *:nth-child(6){animation-delay:.4s}.skh .hero-in > *:nth-child(7){animation-delay:.48s}
@keyframes skh-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}

.skh .hero-visual{position:relative;min-height:420px;display:grid;place-items:center;animation:skh-fade 1.2s ease .2s both}
@keyframes skh-fade{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
.skh .orb{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#f0f0f2 55%,#e9e9ec);border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,0,0,.07)}
.skh .orbit{position:absolute;width:420px;height:180px;border:1px dashed #cfcfd4;border-radius:50%;animation:skh-spin 26s linear infinite}
.skh .orbit.two{width:400px;height:160px;border-style:solid;border-color:#e2e2e6;animation:skh-spin2 34s linear infinite}
@keyframes skh-spin{from{transform:rotate(-28deg)}to{transform:rotate(332deg)}}
@keyframes skh-spin2{from{transform:rotate(54deg)}to{transform:rotate(-306deg)}}
.skh .core{position:relative;width:176px;height:176px;border-radius:36px;background:#0a0a0a;color:#fff;box-shadow:0 24px 60px rgba(0,0,0,.22);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;animation:skh-pulse 4s ease-in-out infinite}
@keyframes skh-pulse{0%,100%{box-shadow:0 24px 60px rgba(0,0,0,.22)}50%{box-shadow:0 24px 60px rgba(0,0,0,.22),0 0 0 14px rgba(0,0,0,.04)}}
.skh .core strong{font-size:34px;letter-spacing:-.06em}
.skh .core small{font-size:10px;letter-spacing:.15em;color:rgba(255,255,255,.7);text-transform:uppercase}
.skh .float-card{position:absolute;background:rgba(255,255,255,.92);border:1px solid var(--line);border-radius:15px;padding:13px 15px;box-shadow:0 18px 40px rgba(0,0,0,.08);backdrop-filter:blur(10px);font-size:12px;animation:skh-bob 6s ease-in-out infinite}
.skh .float-card b{display:block;font-size:13px;margin-bottom:3px}
.skh .float-card span{color:var(--muted);font-size:10px}
.skh .fc1{top:45px;left:0}.skh .fc2{right:-2px;top:110px;animation-delay:-2s}.skh .fc3{bottom:40px;left:20px;animation-delay:-4s}
@keyframes skh-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}

/* Sections */
.skh .section{padding:96px 0}
.skh .bg-soft{background:var(--soft)}
.skh .section-head{max-width:720px;margin-bottom:40px}
.skh .kicker{color:#7a7a80;font-size:11px;font-weight:800;letter-spacing:.15em;text-transform:uppercase}
.skh h2{font-size:clamp(31px,4vw,48px);line-height:1.1;letter-spacing:-.045em;margin:12px 0 15px}
.skh .lead{font-size:16px;color:var(--muted);max-width:680px;line-height:1.75;margin:0}
.skh .card{background:#fff;border:1px solid var(--line);border-radius:18px;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
.skh .card:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.07);border-color:#d6d6da}
.skh .symbol{width:42px;height:42px;border-radius:12px;background:#0a0a0a;color:#fff;display:grid;place-items:center;font-size:18px;margin-bottom:16px;transition:transform .3s ease}
.skh .card:hover .symbol{transform:rotate(-6deg) scale(1.06)}

/* Pricing strip */
.skh .pricing-strip{padding:0 0 72px;background:#fafafa}
.skh .pricing-panel{display:grid;grid-template-columns:1.05fr 1fr 1fr;align-items:center;border:1px solid var(--line);border-radius:22px;background:#fff;box-shadow:0 20px 50px rgba(0,0,0,.05);overflow:hidden}
.skh .pricing-intro{padding:30px}
.skh .pricing-intro h2{font-size:clamp(22px,2.6vw,31px);margin:8px 0}
.skh .pricing-intro p{font-size:13px;color:var(--muted);margin:0;line-height:1.65}
.skh .pricing-amount{padding:26px 30px;border-left:1px solid var(--line);border-right:1px solid var(--line);align-self:stretch;display:flex;flex-direction:column;justify-content:center}
.skh .pricing-amount strong{font-size:clamp(48px,6vw,72px);line-height:1;letter-spacing:-.075em;font-weight:800}
.skh .pricing-amount span{display:block;font-size:13px;margin-top:7px;font-weight:600}
.skh .pricing-amount p{font-size:12px;color:var(--muted);line-height:1.6;margin:14px 0 0}
.skh .pricing-details{padding:26px 28px}
.skh .pricing-details ul{padding:0;margin:0;list-style:none;display:grid;gap:10px}
.skh .pricing-details li{font-size:13px;color:#2a2a2e;display:flex;gap:10px;align-items:flex-start}
.skh .pricing-details li:before{content:"✓";flex:none;width:18px;height:18px;border-radius:50%;background:#0a0a0a;color:#fff;font-size:10px;display:grid;place-items:center;font-weight:800;margin-top:1px}
.skh .pricing-caption{font-size:11px;color:#8a8a90;margin:14px 0 0}
.skh .pricing-foot{text-align:center;color:var(--muted);font-size:13px;margin:18px auto 0;max-width:760px}

/* Hybrid */
.skh .hybrid-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.skh .hybrid-card{padding:26px}
.skh .hybrid-card h3{font-size:19px;margin:0 0 12px}
.skh .hybrid-card p{font-size:13px;line-height:1.7;color:var(--muted);margin:0 0 14px}
.skh .hybrid-card ul{padding:0;margin:0;list-style:none;display:grid;gap:8px}
.skh .hybrid-card li{font-size:12.5px;line-height:1.55;color:#2a2a2e}
.skh .hybrid-card li{display:flex;gap:10px;align-items:baseline}.skh .hybrid-card li:before{content:"";flex:none;width:5px;height:5px;border-radius:50%;background:#9a9aa0;transform:translateY(-2px)}
.skh .hybrid-card.hybrid-us{background:#0a0a0a;border-color:#0a0a0a;color:#fff;box-shadow:0 24px 50px rgba(0,0,0,.18)}
.skh .hybrid-us p{color:rgba(255,255,255,.7)}.skh .hybrid-us li{color:rgba(255,255,255,.88)}.skh .hybrid-us li:before{background:#fff}
.skh .hybrid-us .tag{display:inline-block;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#0a0a0a;background:#fff;padding:6px 10px;border-radius:30px;margin-bottom:13px;font-weight:800}
.skh .hybrid-result{margin-top:18px;padding:24px 26px;border-radius:18px;background:#fff;border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:20px}
.skh .hybrid-result strong{font-size:clamp(19px,2.5vw,26px);letter-spacing:-.03em}
.skh .hybrid-result span{font-size:13px;color:var(--muted);max-width:440px;line-height:1.6}

/* Approach */
.skh .model-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.skh .model-card{padding:30px;min-height:250px}
.skh .model-card h3{margin:0 0 9px;font-size:21px;letter-spacing:-.025em}
.skh .model-card p{margin:0;color:var(--muted);font-size:14px;line-height:1.7}
.skh .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.skh .chip{font-size:11px;border-radius:99px;padding:7px 11px;background:var(--soft);color:#2a2a2e;border:1px solid var(--line)}
.skh .on-dark .chip{background:rgba(255,255,255,.08);color:rgba(255,255,255,.85);border-color:rgba(255,255,255,.12)}

/* Services */
.skh .services-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.skh .service{padding:24px;min-height:160px}
.skh .service h3{font-size:16px;margin:0 0 7px}
.skh .service p{font-size:13px;color:var(--muted);margin:0;line-height:1.65}

/* Process */
.skh .process{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;counter-reset:step;position:relative}
.skh .step{padding:24px;position:relative}
.skh .step:before{counter-increment:step;content:"0" counter(step);display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1px solid #0a0a0a;font-size:12px;font-weight:800;letter-spacing:.05em;transition:background .3s ease,color .3s ease}
.skh .step:hover:before{background:#0a0a0a;color:#fff}
.skh .step h3{font-size:17px;margin:16px 0 8px}
.skh .step p{font-size:13px;color:var(--muted);margin:0;line-height:1.65}
.skh .proof-note{border:1px dashed #cfcfd4;border-radius:15px;padding:17px;color:var(--muted);font-size:12px;margin-top:22px;background:#fff}

/* Initiative: the one dark accent block */
.skh .initiative{padding:48px;border-radius:28px;background:#0a0a0a;color:#fff;overflow:hidden;position:relative;box-shadow:0 30px 70px rgba(0,0,0,.18)}
.skh .initiative:after{content:"";position:absolute;width:420px;height:420px;border-radius:50%;border:1px solid rgba(255,255,255,.1);right:-140px;top:-200px;box-shadow:0 0 0 40px rgba(255,255,255,.025),0 0 0 90px rgba(255,255,255,.015);animation:skh-breathe 8s ease-in-out infinite}
@keyframes skh-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.skh .initiative .eyebrow{color:rgba(255,255,255,.8)}
.skh .initiative .lead{color:rgba(255,255,255,.7)}
.skh .initiative-top{display:grid;grid-template-columns:1.1fr .9fr;gap:35px;align-items:center;position:relative;z-index:1}
.skh .initiative-price{padding:26px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);border-radius:20px;text-align:center}
.skh .initiative-price .price{font-size:clamp(58px,7vw,88px);font-weight:800;letter-spacing:-.075em;line-height:1}
.skh .initiative-price small{display:block;color:rgba(255,255,255,.7);margin:10px 0 18px;font-size:12px}
.skh .initiative-price .btn{width:100%}
.skh .audience-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin-top:30px;position:relative;z-index:1}
.skh .audience-card{padding:20px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:16px;transition:background .3s ease,transform .3s ease}
.skh .audience-card:hover{background:rgba(255,255,255,.08);transform:translateY(-3px)}
.skh .audience-card .symbol{background:#fff;color:#0a0a0a}
.skh .audience-card h3{font-size:16px;margin:0 0 6px}
.skh .audience-card p{font-size:12.5px;color:rgba(255,255,255,.65);margin:0;line-height:1.65}
.skh .initiative-note{font-size:11px;color:rgba(255,255,255,.45);margin:20px 0 0;max-width:900px;position:relative;z-index:1}

/* Founders */
.skh .founder-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.skh .founder-card{padding:26px}
.skh .founder-card h3{font-size:17px;margin:0 0 8px}
.skh .founder-card p{font-size:13px;color:var(--muted);margin:0;line-height:1.7}

/* CTA */
.skh .cta-band{padding:96px 0 88px;text-align:center;background:linear-gradient(180deg,#fff,#f4f4f5)}
.skh .cta-band .eyebrow{justify-content:center}
.skh .cta-band h2{max-width:760px;margin:12px auto 15px}
.skh .cta-band p{color:var(--muted);max-width:600px;margin:0 auto 26px}
.skh .fineprint{font-size:11px;color:#9a9aa0;margin:28px auto 0;max-width:850px;line-height:1.6}

@media(max-width:900px){
  .skh .hero{min-height:auto;padding:110px 0 56px}
  .skh .hero-grid{grid-template-columns:1fr;gap:10px}.skh .hero-visual{min-height:380px}
  .skh .hybrid-grid{grid-template-columns:1fr}.skh .hybrid-result{align-items:flex-start;flex-direction:column}
  .skh .pricing-panel{grid-template-columns:1fr 1fr}.skh .pricing-intro{grid-column:1/-1;padding-bottom:16px}.skh .pricing-amount{border-left:0;border-top:1px solid var(--line)}
  .skh .pricing-details{border-top:1px solid var(--line)}
  .skh .services-grid{grid-template-columns:repeat(2,1fr)}
  .skh .initiative-top{grid-template-columns:1fr}
  .skh .process{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:640px){
  .skh .wrap{width:min(var(--max),calc(100% - 30px))}
  .skh .hero{padding:96px 0 40px}.skh h1{font-size:36px}.skh .hero-copy{font-size:15px}
  .skh .hero-visual{min-height:320px;transform:scale(.88);margin:-10px -20px}
  .skh .orb{width:250px;height:250px}.skh .orbit{width:330px;height:145px}.skh .orbit.two{width:320px;height:130px}
  .skh .core{width:150px;height:150px}.skh .core strong{font-size:28px}
  .skh .fc1{left:-4px;top:28px}.skh .fc2{right:-4px;top:90px}.skh .fc3{left:0;bottom:22px}
  .skh .pricing-panel{grid-template-columns:1fr}.skh .pricing-intro{grid-column:auto}
  .skh .pricing-amount{border-right:0}
  .skh .section{padding:68px 0}.skh .model-grid,.skh .services-grid,.skh .founder-grid{grid-template-columns:1fr}
  .skh .model-card{min-height:0}
  .skh .initiative{padding:28px 20px}.skh .audience-grid{grid-template-columns:1fr}
}
`;

const services = [
  ['▤', 'Web & SaaS products', 'Web applications, SaaS platforms, dashboards and customer-facing products.'],
  ['▣', 'Mobile applications', 'iOS, Android and cross-platform mobile experiences.'],
  ['✳', 'AI products & integrations', 'AI features, model integrations, intelligent workflows and automation.'],
  ['⌘', 'Backend & APIs', 'Application logic, databases, integrations and reliable backend systems.'],
  ['◈', 'Cloud & DevOps', 'Deployment workflows, infrastructure, monitoring and performance improvements.'],
  ['✓', 'Quality & product improvement', 'Testing, bug fixes, maintenance, redesigns and new product capabilities.'],
];

const steps = [
  ['Understand', 'Clarify the product, users, requirements and business priorities.'],
  ['Plan', 'Define a practical technical approach, milestones and acceptance criteria.'],
  ['Build & validate', 'Use AI-assisted workflows with human review, testing and quality checks.'],
  ['Deliver & improve', 'Deploy agreed work, hand over clearly and plan the next iteration.'],
];

const audiences = [
  ['↗', 'Entrepreneurs & founders', 'Validate an idea, build an MVP, launch a startup or add new capabilities to a product already in the market.'],
  ['✳', 'Students & aspiring builders', 'Turn a university project, research idea, portfolio concept or ambitious side project into something real.'],
  ['⌂', 'Schools & universities', 'Give students a way to explore real-world product building, collaborate with engineers and bring project ideas to life.'],
];

const founders = [
  ['↗', 'Business & product guidance', 'Practical conversations around product direction, business models, go-to-market choices and growth priorities.'],
  ['◎', 'Fundraising preparation', 'For suitable ventures: pitch preparation, fundraising readiness, investor research and outreach preparation. Funding is not guaranteed.'],
  ['⌘', 'Founder connections', 'Opportunities to connect with builders, founders, mentors and potential collaborators where there is a relevant fit.'],
];

// Fades elements with class "rv" in as they scroll into view.
const useReveal = (ref) => {
  useEffect(() => {
    const els = ref.current ? ref.current.querySelectorAll('.rv') : [];
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
};

const d = (i) => `rv rv-d${Math.min(i + 1, 5)}`;

const Home = () => {
  const root = useRef(null);
  useReveal(root);

  return (
    <div className="skh" ref={root}>
      <style>{css}</style>

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-in">
            <div className="eyebrow">AI-native technology company</div>
            <h1>AI can write code. <span className="hl">Can it build your company?</span></h1>
            <h2 className="hero-sub">That's why we bring humans.</h2>
            <p className="hero-copy">We combine advanced AI with human engineering, product thinking and execution to turn ambitious ideas into real businesses.</p>
            <h2 className="hero-3">We bring the 3%.</h2>
            <p className="hero-tag">AI-powered engineering. Human-led execution.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#build">Build something with us ↗</a>
              <a className="btn btn-secondary" href="#approach">Our engineering approach</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract illustration representing AI and human engineering">
            <div className="orb" /><div className="orbit" /><div className="orbit two" />
            <div className="core"><strong>AI + H</strong><small>Human intelligence</small></div>
            <div className="float-card fc1"><b>AI capabilities</b><span>Models · agents · workflows</span></div>
            <div className="float-card fc2"><b>Human expertise</b><span>Judgment · quality · ownership</span></div>
            <div className="float-card fc3"><b>Real-world outcomes</b><span>Build · launch · grow</span></div>
          </div>
        </div>
      </section>

      <section className="pricing-strip" aria-label="Transparent engineering pricing">
        <div className="wrap">
          <div className="pricing-panel rv">
            <div className="pricing-intro">
              <div className="kicker">Straightforward. Transparent. Built to make ideas happen.</div>
              <h2>Don't let development costs stop you from building.</h2>
              <p>Get experienced, AI-enabled engineering without the traditional price tag. Whether you're a founder, student, independent builder or institution, there's a more accessible way to bring your next idea to life.</p>
              <Link className="btn btn-primary" to="/connect" style={{ marginTop: 18 }}>Apply to the programme ↗</Link>
            </div>
            <div className="pricing-amount">
              <strong>$10</strong>
              <span>per engineering hour</span>
              <p>One clear hourly rate. No confusing pricing tiers. No surprise developer-rate changes.</p>
            </div>
            <div className="pricing-details">
              <ul>
                <li>Know the hourly rate before your project starts</li>
                <li>Agree scope and estimated hours upfront</li>
                <li>AI-assisted workflows with human engineering oversight</li>
                <li>Build, launch or improve real products with our team</li>
              </ul>
              <p className="pricing-caption">You stay in control of the scope and budget. Third-party services, subscriptions and infrastructure are separate unless included in your written estimate.</p>
            </div>
          </div>
          <p className="pricing-foot rv">A smarter way to use engineering time, so more of your budget goes into building, testing and getting your idea into the world.</p>
        </div>
      </section>

      <section className="section" id="why-hybrid">
        <div className="wrap">
          <div className="section-head rv">
            <div className="kicker">The problem with choosing just one</div>
            <h2>Human-only is expensive. AI-only has limits. The answer is both.</h2>
            <p className="lead">Traditional engineering relies heavily on human hours, which can make building costly. AI can make development faster and cheaper, but it doesn't replace product judgment, engineering decisions or responsibility. We bring both together.</p>
          </div>
          <div className="hybrid-grid">
            <article className={`card hybrid-card ${d(0)}`}>
              <h3>Only humans</h3>
              <p>Experienced people bring context, creativity and judgment, but doing every task manually can take more time and cost more.</p>
              <ul>
                <li>Strong product and engineering judgment</li>
                <li>Human accountability and collaboration</li>
                <li>Higher cost when work is entirely manual</li>
              </ul>
            </article>
            <article className={`card hybrid-card ${d(1)}`}>
              <h3>Only AI</h3>
              <p>AI can generate and transform code quickly, but generated output still needs direction, validation and ownership.</p>
              <ul>
                <li>Fast generation and automation</li>
                <li>Can miss context and requirements</li>
                <li>Needs review, testing and oversight</li>
              </ul>
            </article>
            <article className={`card hybrid-card hybrid-us ${d(2)}`}>
              <span className="tag">The Skandrix approach</span>
              <h3>AI + humans</h3>
              <p>Let AI accelerate suitable tasks. Let experienced engineers make the calls that matter and take responsibility for delivery.</p>
              <ul>
                <li>Less time spent on repetitive work</li>
                <li>Human-led architecture and validation</li>
                <li>More accessible engineering costs</li>
              </ul>
            </article>
          </div>
          <div className="hybrid-result rv">
            <strong>Lower the cost of building. Keep the engineering that matters.</strong>
            <span>By combining AI-assisted workflows with human expertise, we aim to make quality product development more accessible, not by removing engineering, but by using people's time more intelligently.</span>
          </div>
        </div>
      </section>

      <section className="section bg-soft" id="approach">
        <div className="wrap">
          <div className="section-head rv">
            <div className="kicker">A different way to engineer</div>
            <h2>AI brings the speed.<br />Humans bring the judgment.</h2>
            <p className="lead">AI can accelerate research, code generation, testing and repetitive work. Human engineers bring context, critical thinking and responsibility for turning those capabilities into dependable software.</p>
          </div>
          <div className="model-grid">
            <article className={`card model-card ${d(0)}`}>
              <div className="symbol">✳</div>
              <h3>AI-powered workflows</h3>
              <p>We use capable AI models and development tools to accelerate engineering tasks and reduce repetitive effort.</p>
              <div className="chips"><span className="chip">Code generation</span><span className="chip">Research</span><span className="chip">Test assistance</span><span className="chip">Automation</span></div>
            </article>
            <article className={`card model-card ${d(1)}`}>
              <div className="symbol">⌘</div>
              <h3>Human-led engineering</h3>
              <p>Our engineers make technical decisions, review generated code, validate quality and stay accountable for agreed deliverables.</p>
              <div className="chips"><span className="chip">Architecture</span><span className="chip">Security review</span><span className="chip">Product thinking</span><span className="chip">Quality</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="engineering">
        <div className="wrap">
          <div className="section-head rv">
            <div className="kicker">What we build</div>
            <h2>From first idea to the next release.</h2>
            <p className="lead">Whether you're starting from scratch or improving a live product, we bring engineering support to the stage you're at.</p>
          </div>
          <div className="services-grid">
            {services.map(([sym, title, text], i) => (
              <article className={`card service ${d(i % 3)}`} key={title}><div className="symbol">{sym}</div><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft" id="process">
        <div className="wrap">
          <div className="section-head rv">
            <div className="kicker">How we work</div>
            <h2>Modern tools. Thoughtful engineering. Clear delivery.</h2>
            <p className="lead">AI is part of the workflow, not a substitute for understanding the problem or validating the result.</p>
          </div>
          <div className="process">
            {steps.map(([title, text], i) => (
              <article className={`card step ${d(i)}`} key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="proof-note rv">Security and quality are part of the engineering process. We review and test work according to the agreed scope; no development process can promise zero defects or zero vulnerabilities.</div>
        </div>
      </section>

      <section className="section" id="build">
        <div className="wrap">
          <div className="initiative on-dark rv">
            <div className="initiative-top">
              <div>
                <div className="eyebrow">An initiative to make building more accessible</div>
                <h2>Big ideas shouldn't wait for big budgets.</h2>
                <p className="lead">Build your idea, launch a product or bring your next project to life with Skandrix. Get access to AI-powered, human-led engineering for just <strong style={{ color: '#fff' }}>$10 per hour</strong>, with practical support that goes beyond technology.</p>
                <div className="chips">
                  <span className="chip">Real engineering, not just vibe coding</span>
                  <span className="chip">AI-assisted delivery</span>
                  <span className="chip">Human expertise</span>
                  <span className="chip">More than technology</span>
                </div>
              </div>
              <div className="initiative-price">
                <div className="price">$10</div>
                <small>per engineering hour</small>
                <Link className="btn btn-primary" to="/connect">Explore the programme ↗</Link>
              </div>
            </div>
            <div className="audience-grid">
              {audiences.map(([sym, title, text]) => (
                <article className="audience-card" key={title}><div className="symbol">{sym}</div><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
            <p className="initiative-note">Open to people and teams at different stages, not limited to funded startups or a particular academic background. The $10/hour rate applies to agreed engineering work. Scope, availability and project terms are confirmed before work begins. Participants under 18 may need parent/guardian or institutional approval to enter an agreement.</p>
          </div>
        </div>
      </section>

      <section className="section bg-soft" id="founders">
        <div className="wrap">
          <div className="section-head rv">
            <div className="kicker">More than engineering</div>
            <h2>Building something meaningful takes more than writing code.</h2>
            <p className="lead">Building something also means making product, business and growth decisions. We make practical guidance available alongside engineering, depending on your project and needs.</p>
          </div>
          <div className="founder-grid">
            {founders.map(([sym, title, text], i) => (
              <article className={`card founder-card ${d(i)}`} key={title}><div className="symbol">{sym}</div><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" id="contact">
        <div className="wrap rv">
          <div className="eyebrow">Let's build what comes next</div>
          <h2>Have an idea, a product or an engineering challenge?</h2>
          <p>Tell us what you're working on. We'll start with the problem, understand what you need and explore whether Skandrix is the right partner.</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-primary" to="/connect">I want to build something ↗</Link>
            <a className="btn btn-secondary" href="mailto:business@skandrix.com">Discuss a project</a>
          </div>
          <p className="fineprint">AI tools support our engineering workflows; they do not replace human review or agreed delivery responsibility. Engineering pricing and additional programme support are subject to agreed scope, availability and written terms. Fundraising support does not guarantee investment and is not investment or placement advice.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
