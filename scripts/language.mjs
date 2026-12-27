// Language detection runs before the first paint. Keep explicit Spanish URLs stable.
export function languageLinks(lang, path = '/', base = '/') {
  const en = base + path.slice(1);
  const es = base + 'es' + path;
  const link = (code, label, href) =>
    `<a href="${href}" lang="${code}" hreflang="${code}" aria-label="${label}"${lang === code ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`;
  return `<nav class="site-language" aria-label="${lang === 'es' ? 'Idioma' : 'Language'}">${link('en', 'English', en)}<span aria-hidden="true">/</span>${link('es', 'Español', es)}</nav>
<script>
{
  const links = document.querySelectorAll('.site-language a');
  for (const link of links) {
    link.search = location.search;
    link.hash = location.hash;
    link.addEventListener('click', () => {
      try { localStorage.setItem('site.language', link.lang); } catch {}
    });
  }
}
</script>`;
}
export function head(lang, home, path = '/', base = '/') {
  const en = home + path;
  const es = home + '/es' + path;
  return `<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="es" href="${es}">
<link rel="alternate" hreflang="x-default" href="${en}">
${
  lang === 'en'
    ? `<script>
{
  let choice;
  try { choice = localStorage.getItem('site.language'); } catch {}
  const preferred = navigator.languages.find(tag => /^(en|es)(-|$)/i.test(tag));
  const robot = navigator.webdriver || /bot|crawler|spider|slurp|facebookexternalhit|preview|lighthouse|headless|whatsapp/i.test(navigator.userAgent);
  if (!robot && (choice === 'es' || (!choice && /^es/i.test(preferred || '')))) {
    document.documentElement.style.visibility = 'hidden';
    location.replace('${base}es${path}' + location.search + location.hash);
  }
}
</script>`
    : ''
}
<style>
.site-language{display:flex;align-items:center;justify-content:center;position:relative;font:500 11px/1 ui-monospace,monospace;letter-spacing:0;text-transform:none;color:inherit;z-index:5}
.site-language a{display:flex;align-items:center;box-sizing:border-box;width:44px;height:44px;padding:0 10px;color:inherit;text-decoration:none;opacity:.8}
.site-language a:first-child{justify-content:flex-end}
.site-language span{position:absolute;opacity:.6;pointer-events:none}
.site-language a:is([aria-current],:hover){text-decoration:underline;text-underline-offset:3px;opacity:1}
.site-language a:focus-visible{outline:2px solid currentColor;outline-offset:-5px}
</style>`;
}
