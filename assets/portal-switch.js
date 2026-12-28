/* Shared exam navigation. Each portal retains its existing origin and study records. */
(() => {
  if (document.querySelector('.pe-exam-switch')) return;
  const rrb=!!document.getElementById('peHeader');
  const header=document.querySelector('body > header');
  if (!header) return;
  const style=document.createElement('style');
  style.textContent=`
    .pe-exam-switch{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 2%;background:#203753;color:#ebf4ff;border-top:1px solid #ffffff20;font:600 13px/1.35 system-ui,sans-serif;box-sizing:border-box}
    .pe-exam-switch .pe-exam-label{color:#d0dfef;letter-spacing:.02em;margin-right:4px}
    .pe-exam-switch a,.pe-exam-switch .pe-exam-active{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:7px 14px;border-radius:8px;border:1px solid #ffffff45;text-decoration:none;color:#fff;background:#ffffff0c;box-sizing:border-box;font:inherit;white-space:normal;text-align:center}
    .pe-exam-switch .pe-exam-active{background:#a4eddd;color:#102c37;border-color:#a4eddd;font-weight:750}
    .pe-exam-switch a:hover{background:#ffffff22;border-color:#94bfe9}
    .pe-exam-switch a:focus-visible{outline:3px solid #f5d187;outline-offset:2px}
    body.dark .pe-exam-switch{background:#14243c}
    body.focus .pe-exam-switch{display:none}
    @media(max-width:550px){.pe-exam-switch{gap:6px;padding:8px 3%}.pe-exam-switch .pe-exam-label{flex-basis:100%;font-size:12px}.pe-exam-switch a,.pe-exam-switch .pe-exam-active{flex:1;min-width:0;min-height:42px;padding:6px 8px}}
    @media print{.pe-exam-switch{display:none!important}}
  `;
  document.head.append(style);
  const nav=document.createElement('nav');
  nav.className='pe-exam-switch';nav.setAttribute('aria-label','Choose exam portal');
  const label=document.createElement('span');label.className='pe-exam-label';label.textContent='Exam portal';nav.append(label);
  const portals=[['BPSC · General Studies','https://edutech.dipanshupriyadarshi.co.in/',!rrb],['RRB JE · Civil Engineering','https://dipanshupriyadarshi.github.io/rrb-je-ce/',rrb]];
  portals.forEach(([title,url,active])=>{
    const el=document.createElement(active?'span':'a');el.textContent=title;
    if(active){el.className='pe-exam-active';el.setAttribute('aria-current','page')}else{el.href=url;const arrow=document.createElement('span');arrow.textContent='→';arrow.setAttribute('aria-hidden','true');el.append(arrow)}
    nav.append(el);
  });
  header.after(nav);
})();
