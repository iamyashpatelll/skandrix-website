import React, { useEffect, useRef, useState } from 'react';
import CountryCodePicker, { COUNTRIES } from '../components/CountryCodePicker';

const CONTACT_EMAIL = 'business@skandrix.com';
// Web3Forms access keys are public by design: they only allow sending to our inbox.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY || '9af935b8-047a-45f4-a776-d1e07c582942';

const css = `
.skb{--ink:#0a0a0a;--muted:#5f6368;--soft:#f6f6f7;--line:#e7e7ea;--max:1160px;
  background:linear-gradient(180deg,#fafafa,#fff);color:var(--ink);line-height:1.5;hyphens:none;-webkit-hyphens:none}
.skb *{box-sizing:border-box}
.skb .wrap{width:min(var(--max),calc(100% - 44px));margin:auto}
.skb main{padding:128px 0 96px}
.skb .eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:800;color:#7a7a80}
.skb .eyebrow:before{content:"";width:22px;height:1px;background:currentColor}
.skb .section-intro{max-width:860px;margin-bottom:34px}.skb .section-intro p{max-width:680px}
.skb .section-intro h1{font-size:clamp(32px,3.8vw,48px);font-weight:800;letter-spacing:-.045em;line-height:1.08;margin:12px 0}
.skb .section-intro p{color:var(--muted);font-size:15px;line-height:1.7;margin:0}

.skb .application-layout{display:grid;grid-template-columns:.72fr 1.28fr;gap:28px;align-items:start}
.skb .left-col{display:grid;gap:14px;position:sticky;top:96px}
.skb .info-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
.skb .info-card:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(0,0,0,.06);border-color:#d6d6da}
.skb .info-card .number{font-size:10px;font-weight:800;letter-spacing:.12em;color:#7a7a80}
.skb .info-card h3{font-size:16px;font-weight:800;margin:8px 0 6px}
.skb .info-card p{font-size:12.5px;color:var(--muted);line-height:1.65;margin:0}
.skb .callout{background:#0a0a0a;color:#fff;border-radius:16px;padding:22px}
.skb .callout strong{font-size:14px}
.skb .callout p{font-size:12.5px;color:rgba(255,255,255,.7);line-height:1.6;margin:6px 0 0}

.skb .form-shell{background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 20px 50px rgba(0,0,0,.06);overflow:hidden}
.skb .form-top{padding:26px 28px 20px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:15px}
.skb .form-top h2{font-size:22px;font-weight:800;letter-spacing:-.035em;margin:0}
.skb .form-top span{font-size:10px;letter-spacing:.1em;color:#8a8a90;font-weight:700}
.skb .form-body{padding:26px 28px 30px}
.skb .form-section{margin-bottom:26px}
.skb .form-section-title{display:flex;align-items:center;gap:10px;font-size:11px;text-transform:uppercase;letter-spacing:.1em;font-weight:800;color:#2a2a2e;margin-bottom:14px}
.skb .form-section-title b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#0a0a0a;color:#fff;font-size:10px;letter-spacing:0}
.skb .form-section-title:after{content:"";height:1px;background:var(--line);flex:1}
.skb .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.skb .field{display:flex;flex-direction:column;gap:6px}
.skb .field.full{grid-column:1/-1}
.skb .field label{font-size:12px;font-weight:700;color:#2a2a2e}
.skb .field label i{font-style:normal;font-weight:500;color:#8a8a90}
.skb .field input,.skb .field select,.skb .field textarea{border:1px solid #dcdce0;border-radius:10px;background:#fcfcfc;padding:12px;font-size:13px;color:var(--ink);width:100%;outline:none;font-family:inherit;transition:border-color .2s ease,box-shadow .2s ease,background .2s ease}
.skb .field input:focus,.skb .field select:focus,.skb .field textarea:focus{border-color:#0a0a0a;background:#fff;box-shadow:0 0 0 3px rgba(0,0,0,.06)}
.skb .field textarea{min-height:110px;resize:vertical}
.skb .phone{display:flex;gap:8px}.skb .phone input{flex:1;min-width:0}
.skb .field small{font-size:11px;color:#8a8a90}
.skb .options{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.skb .option{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:10px;padding:11px 12px;font-size:12px;color:#2a2a2e;cursor:pointer;transition:border-color .2s ease,background .2s ease}
.skb .option:hover{border-color:#bdbdc2}
.skb .option input{accent-color:#0a0a0a;margin:0}
.skb .option.on{border-color:#0a0a0a;background:var(--soft)}
.skb .submit-row{border-top:1px solid var(--line);padding-top:20px}
.skb .fine{font-size:11px;color:#8a8a90;line-height:1.65;margin:0 0 14px}
.skb .submit{border:0;width:100%;background:#0a0a0a;color:#fff;border-radius:999px;padding:16px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;transition:transform .25s ease,box-shadow .25s ease}
.skb .submit:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(0,0,0,.18)}
.skb .submit:disabled{opacity:.6;cursor:wait;transform:none;box-shadow:none}
.skb .status.ok{background:#0a0a0a;color:#fff;border-color:#0a0a0a;animation:skb-pop .35s ease-out}
.skb .status.err{background:#fff5f5;border-color:#f3c9c9;color:#7a1f1f}
@keyframes skb-pop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.skb .status{margin-top:12px;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:13px;font-size:12px;line-height:1.55;color:#2a2a2e}

.skb .rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.skb .rv.in{opacity:1;transform:none}
.skb .rv-d1{transition-delay:.08s}.skb .rv-d2{transition-delay:.16s}.skb .rv-d3{transition-delay:.24s}.skb .rv-d4{transition-delay:.32s}
@media (prefers-reduced-motion:reduce){.skb .rv{opacity:1;transform:none;transition:none}}

@media(max-width:850px){.skb .application-layout{grid-template-columns:1fr}.skb .left-col{position:static;grid-template-columns:1fr 1fr}.skb .callout{grid-column:1/-1}}
@media(max-width:560px){.skb .wrap{width:calc(100% - 30px)}.skb main{padding:104px 0 64px}.skb .left-col{grid-template-columns:1fr}.skb .callout{grid-column:auto}
  .skb .form-top,.skb .form-body{padding-left:18px;padding-right:18px}.skb .grid,.skb .options{grid-template-columns:1fr}.skb .field.full{grid-column:auto}}
`;

const supportOptions = [
  'Engineering & development',
  'Product & business guidance',
  'Fundraising preparation',
  'Networking & connections',
  'Technical review & improvements',
  'Not sure yet',
];

const empty = {
  name: '', email: '', phone_country: 'in', phone: '', applicant_type: '',
  project_type: '', project_stage: '', project_description: '', project_link: '',
  support: [],
};

const BuildWithUs = () => {
  const root = useRef(null);
  const [form, setForm] = useState(empty);
  // idle | sending | sent | error
  const [state, setState] = useState('idle');
  const [botcheck, setBotcheck] = useState(false);

  useEffect(() => {
    const els = root.current ? root.current.querySelectorAll('.rv') : [];
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return undefined; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const toggle = (v) => setForm((f) => ({
    ...f, support: f.support.includes(v) ? f.support.filter((x) => x !== v) : [...f.support, v],
  }));

  // Sends the application to Skandrix's inbox through Web3Forms.
  const submit = async (e) => {
    e.preventDefault();
    if (state === 'sending') return;
    const dial = (COUNTRIES.find((c) => c[0] === form.phone_country) || COUNTRIES[0])[2];
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Build with Skandrix application: ${form.name}`,
          from_name: 'Skandrix website',
          replyto: form.email,
          botcheck,
          Name: form.name,
          Email: form.email,
          Phone: `${dial} ${form.phone}`,
          'I am a': form.applicant_type,
          'Project type': form.project_type,
          Stage: form.project_stage,
          'Project description': form.project_description,
          Link: form.project_link || '-',
          'Support needed': form.support.length ? form.support.join(', ') : '-',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      setState('sent');
      setForm(empty);
    } catch (err) {
      console.error('Application failed to send:', err);
      setState('error');
    }
  };

  return (
    <div className="skb" ref={root}>
      <style>{css}</style>
      <main id="apply">
        <div className="wrap">
          <div className="section-intro rv">
            <div className="eyebrow">Your next step starts here</div>
            <h1>Tell us what you're working on.</h1>
            <p>No company registration, funding round or polished business plan required. Tell us where you are and what you want to make. We'll take it from there.</p>
          </div>

          <div className="application-layout">
            <aside className="left-col" id="how">
              <div className="info-card rv rv-d1"><div className="number">01 / BUILD</div><h3>Engineering that moves you forward</h3><p>Web and SaaS products, mobile apps, AI integrations, backend systems, cloud, QA and improvements to products already in use.</p></div>
              <div className="info-card rv rv-d2"><div className="number">02 / THINK</div><h3>More than development</h3><p>Get practical product and business guidance. Suitable ventures can also receive fundraising preparation and investor research support.</p></div>
              <div className="info-card rv rv-d3"><div className="number">03 / CONNECT</div><h3>Build alongside people</h3><p>Where there's a relevant fit, we help create connections with founders, builders, mentors and potential collaborators.</p></div>
              <div className="callout rv rv-d4"><strong>Not vibe coding. Real engineering.</strong><p>AI helps accelerate the work. Engineers guide architecture, review, test and take responsibility for delivery.</p></div>
            </aside>

            <section className="form-shell rv rv-d1">
              <div className="form-top"><h2>Build with Skandrix</h2><span>APPLICATION · 3–5 MIN</span></div>
              <div className="form-body">
                <form onSubmit={submit}>
                  <div className="form-section">
                    <div className="form-section-title"><b>01</b>About you</div>
                    <div className="grid">
                      <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" value={form.name} onChange={set} placeholder="Your name" autoComplete="name" required /></div>
                      <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" value={form.email} onChange={set} placeholder="you@example.com" autoComplete="email" required /></div>
                      <div className="field"><label htmlFor="phone">Phone number *</label>
                        <div className="phone">
                          <CountryCodePicker value={form.phone_country} onChange={(iso) => setForm((f) => ({ ...f, phone_country: iso }))} />
                          <input id="phone" name="phone" type="tel" inputMode="tel" value={form.phone} onChange={set} placeholder="98765 43210" autoComplete="tel-national" pattern="[0-9 ]{6,16}" title="Numbers only, 6 to 16 digits" required />
                        </div></div>
                      <div className="field"><label htmlFor="type">I am a... *</label>
                        <select id="type" name="applicant_type" value={form.applicant_type} onChange={set} required>
                          <option value="">Choose one</option><option>Founder / entrepreneur</option><option>Student</option><option>Independent builder</option><option>School / university / educator</option><option>Existing business / product team</option><option>Other</option>
                        </select></div>
                    </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section-title"><b>02</b>Your project</div>
                    <div className="grid">
                      <div className="field"><label htmlFor="kind">What do you want to build? *</label>
                        <select id="kind" name="project_type" value={form.project_type} onChange={set} required>
                          <option value="">Select project type</option><option>Website / web application</option><option>SaaS product</option><option>Mobile application</option><option>AI product / integration</option><option>Student / academic / research project</option><option>Business tool / automation</option><option>Improve an existing product</option><option>Idea, need help shaping it</option><option>Other</option>
                        </select></div>
                      <div className="field"><label htmlFor="stage">Current stage *</label>
                        <select id="stage" name="project_stage" value={form.project_stage} onChange={set} required>
                          <option value="">Select stage</option><option>Just an idea</option><option>Researching / validating</option><option>Planning / designing</option><option>Building a first version</option><option>Already launched</option><option>Need improvements / scaling</option><option>Academic project / coursework</option>
                        </select></div>
                      <div className="field full"><label htmlFor="details">Describe your idea or project *</label><textarea id="details" name="project_description" value={form.project_description} onChange={set} placeholder="What are you trying to build, who is it for, and what would you like help with?" required /></div>
                      <div className="field full"><label htmlFor="url">Website, prototype or reference link <i>(optional)</i></label><input id="url" name="project_link" type="url" value={form.project_link} onChange={set} placeholder="https://" /></div>
                    </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section-title"><b>03</b>What support do you need?</div>
                    <div className="options">
                      {supportOptions.map((v) => (
                        <label key={v} className={`option ${form.support.includes(v) ? 'on' : ''}`}>
                          <input type="checkbox" checked={form.support.includes(v)} onChange={() => toggle(v)} />{v}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="submit-row">
                    <p className="fine">By submitting, you agree that Skandrix may contact you about your application. Please don't include passwords or confidential material.</p>
                    <input type="checkbox" name="botcheck" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
                    <button className="submit" type="submit" disabled={state === 'sending'}>
                      {state === 'sending' ? 'Sending…' : 'Send my application ↗'}
                    </button>
                    {state === 'sent' && (
                      <div className="status ok" role="status">
                        <strong>Application sent. Thank you!</strong> We've received your details and will get back to you soon.
                      </div>
                    )}
                    {state === 'error' && (
                      <div className="status err" role="alert">
                        Sorry, your application couldn't be sent. Please try again, or email us at <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontWeight: 700 }}>{CONTACT_EMAIL}</a>.
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BuildWithUs;
