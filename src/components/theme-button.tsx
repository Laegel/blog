export const THEME_KEY = "theme";

const toggle = () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {} // private browsing: the choice just isn't remembered
  document
    .querySelector<HTMLIFrameElement>("iframe.giscus-frame")
    ?.contentWindow?.postMessage(
      { giscus: { setConfig: { theme } } },
      "https://giscus.app"
    );
};

// Both labels are in the page and CSS shows the right one, so nothing flickers while loading.
const ThemeButton = () => (
  <button type="button" className="theme-button" onClick={toggle}>
    <span className="when-dark">Mode clair</span>
    <span className="when-light">Mode sombre</span>
  </button>
);

export default ThemeButton;
