(() => {
  const cs = (sel, pseudo) => getComputedStyle(document.querySelector(sel), pseudo || null);
  const de = document.documentElement;
  const vw = de.clientWidth;
  const offenders = [...document.querySelectorAll('body *')]
    .filter((el) => {
      if (el.closest('.is-hidden') || el.closest('.table-wrap') && el !== document.querySelector('.table-wrap')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 0.5 || r.left < -0.5);
    })
    .filter((el) => !el.closest('.page-hero') || el.classList.contains('page-hero'))
    .map((el) => el.tagName.toLowerCase() + '.' + [...el.classList].join('.') + ' r=' + Math.round(el.getBoundingClientRect().right));
  let rules = 0;
  const walk = (list) => { for (const r of list) { rules++; if (r.cssRules) walk(r.cssRules); } };
  for (const s of document.styleSheets) walk(s.cssRules);
  const wrap = document.querySelector('.table-wrap');
  const img = document.getElementById('img1');
  return {
    viewport: vw,
    pageScroll: de.scrollWidth > de.clientWidth,
    bodyScrollWidth: document.body.scrollWidth,
    offenders: offenders.slice(0, 10),
    tableInnerScroll: wrap.scrollWidth > wrap.clientWidth,
    heroOverflow: cs('.page-hero').overflow,
    heroBg: cs('.page-hero').backgroundImage.slice(0, 40),
    navLi: cs('.main-nav li').display,
    navUl: cs('.main-nav ul').display,
    navTops: [...document.querySelectorAll('.main-nav li')].map((li) => Math.round(li.getBoundingClientRect().top)),
    card: cs('.card').position,
    stamp: cs('.stamp').position,
    stampBox: (() => { const c = document.getElementById('card1').getBoundingClientRect(); const s = document.querySelector('#card1 .stamp').getBoundingClientRect(); return { top: Math.round(s.top - c.top), right: Math.round(c.right - s.right), w: Math.round(s.width) }; })(),
    cardTransition: cs('.card').transitionProperty,
    img: { mw: getComputedStyle(img).maxWidth, w: img.getBoundingClientRect().width, ratio: +(img.getBoundingClientRect().width / img.getBoundingClientRect().height).toFixed(2) },
    hidden: cs('#card2').display,
    inputSuccess: cs('#a').borderTopColor,
    inputError: cs('#b').borderTopColor,
    msgSuccess: cs('.msg-success').color,
    titleClip: cs('.hero-title').webkitBackgroundClip || cs('.hero-title').backgroundClip,
    btnPrimary: cs('.btn-primary').backgroundColor + ' / ' + cs('.btn-primary').color,
    bodyBg: cs('body').backgroundColor,
    rules,
  };
})();
