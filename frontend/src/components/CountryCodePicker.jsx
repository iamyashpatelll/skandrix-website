import React, { useEffect, useMemo, useRef, useState } from 'react';

// [ISO code, country name, dial code]. Flags are images because Windows
// browsers do not render flag emoji.
export const COUNTRIES = [
  ['in', 'India', '+91'], ['us', 'United States', '+1'], ['ca', 'Canada', '+1'], ['gb', 'United Kingdom', '+44'],
  ['ae', 'United Arab Emirates', '+971'], ['au', 'Australia', '+61'], ['sg', 'Singapore', '+65'],
  ['de', 'Germany', '+49'], ['fr', 'France', '+33'], ['nl', 'Netherlands', '+31'], ['ie', 'Ireland', '+353'],
  ['sa', 'Saudi Arabia', '+966'], ['qa', 'Qatar', '+974'], ['kw', 'Kuwait', '+965'], ['om', 'Oman', '+968'],
  ['bh', 'Bahrain', '+973'], ['nz', 'New Zealand', '+64'], ['za', 'South Africa', '+27'], ['ng', 'Nigeria', '+234'],
  ['ke', 'Kenya', '+254'], ['pk', 'Pakistan', '+92'], ['bd', 'Bangladesh', '+880'], ['lk', 'Sri Lanka', '+94'],
  ['np', 'Nepal', '+977'], ['my', 'Malaysia', '+60'], ['id', 'Indonesia', '+62'], ['ph', 'Philippines', '+63'],
  ['th', 'Thailand', '+66'], ['vn', 'Vietnam', '+84'], ['jp', 'Japan', '+81'], ['kr', 'South Korea', '+82'],
  ['cn', 'China', '+86'], ['hk', 'Hong Kong', '+852'], ['it', 'Italy', '+39'], ['es', 'Spain', '+34'],
  ['se', 'Sweden', '+46'], ['ch', 'Switzerland', '+41'], ['br', 'Brazil', '+55'], ['mx', 'Mexico', '+52'],
];

const flag = (iso) => `https://flagcdn.com/w40/${iso}.png`;

const css = `
.ccp{position:relative;flex:0 0 auto}
.ccp-btn{height:100%;display:flex;align-items:center;gap:8px;border:1px solid #dcdce0;border-radius:10px;background:#fcfcfc;padding:0 10px 0 12px;font:inherit;font-size:13px;color:#0a0a0a;cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease;min-height:44px}
.ccp-btn:hover{border-color:#bdbdc2}
.ccp-btn:focus-visible,.ccp.open .ccp-btn{outline:none;border-color:#0a0a0a;box-shadow:0 0 0 3px rgba(0,0,0,.06);background:#fff}
.ccp-flag{width:22px;height:16px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px rgba(0,0,0,.08);flex:none;background:#eee}
.ccp-code{font-weight:700;font-variant-numeric:tabular-nums}
.ccp-chev{width:10px;height:10px;opacity:.55;transition:transform .2s ease}
.ccp.open .ccp-chev{transform:rotate(180deg)}
.ccp-pop{position:absolute;z-index:30;top:calc(100% + 6px);left:0;width:280px;max-width:none;background:#fff;border:1px solid #e7e7ea;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.12);overflow:hidden;animation:ccp-in .16s ease-out}
@keyframes ccp-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.ccp-search{display:block;width:100%;border:0;border-bottom:1px solid #eee;padding:12px 14px;font:inherit;font-size:13px;outline:none}
.ccp-list{max-height:260px;overflow-y:auto;margin:0;padding:6px;list-style:none}
.ccp-item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;font-size:13px;cursor:pointer}
.ccp-item:hover,.ccp-item.active{background:#f4f4f5}
.ccp-item.sel{font-weight:700}
.ccp-item .ccp-name{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ccp-item .ccp-dial{color:#6b6b70;font-variant-numeric:tabular-nums}
.ccp-empty{padding:14px;font-size:12px;color:#8a8a90}
`;

const CountryCodePicker = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const search = useRef(null);
  const list = useRef(null);

  const current = COUNTRIES.find((c) => c[0] === value) || COUNTRIES[0];
  const items = useMemo(() => {
    const t = q.trim().toLowerCase().replace(/^\+/, '');
    if (!t) return COUNTRIES;
    return COUNTRIES.filter(([, name, dial]) => name.toLowerCase().includes(t) || dial.slice(1).startsWith(t));
  }, [q]);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    setTimeout(() => search.current && search.current.focus(), 0);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  useEffect(() => { setActive(0); }, [q]);

  useEffect(() => {
    const el = list.current && list.current.children[active];
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const pick = (iso) => { onChange(iso); setOpen(false); setQ(''); };

  const onKey = (e) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, items.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); if (items[active]) pick(items[active][0]); }
  };

  return (
    <div className={`ccp ${open ? 'open' : ''}`} ref={root}>
      <style>{css}</style>
      <button type="button" className="ccp-btn" aria-haspopup="listbox" aria-expanded={open}
        aria-label={`Country code: ${current[1]} ${current[2]}`} onClick={() => setOpen((o) => !o)}>
        <img className="ccp-flag" src={flag(current[0])} alt="" />
        <span className="ccp-code">{current[2]}</span>
        <svg className="ccp-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </button>
      {open && (
        <div className="ccp-pop">
          <input ref={search} className="ccp-search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="Search country or code" aria-label="Search country or code" />
          <ul className="ccp-list" role="listbox" ref={list}>
            {items.map(([iso, name, dial], i) => (
              <li key={iso} role="option" aria-selected={iso === current[0]}
                className={`ccp-item ${i === active ? 'active' : ''} ${iso === current[0] ? 'sel' : ''}`}
                onMouseEnter={() => setActive(i)} onClick={() => pick(iso)}>
                <img className="ccp-flag" src={flag(iso)} alt="" loading="lazy" />
                <span className="ccp-name">{name}</span>
                <span className="ccp-dial">{dial}</span>
              </li>
            ))}
            {!items.length && <li className="ccp-empty">No country found</li>}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CountryCodePicker;
