export type Theme = 'dark' | 'light';
export const THEME_KEY = 'satuk-theme';

/** Sayfa boyanmadan once calisir (flash olmasin). layout icinde inline script olarak eklenir. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}
export function applyTheme(t: Theme) {
  document.documentElement.setAttribute('data-theme', t);
  try { localStorage.setItem(THEME_KEY, t); } catch { /* yok say */ }
  window.dispatchEvent(new CustomEvent('satuk-theme', { detail: t }));
}
