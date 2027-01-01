import { AppearanceControls } from "./AppearanceControls";
import { docsUrl, EXAMPLE_APP_URL, GITHUB_URL } from "./links";
import { Search } from "./search/Search";

/** The site's top bar: wordmark, docs search, the main links, and the theme and light/dark controls. Shared by every page. */
export function SiteHeader({ current }: { current?: "docs" }) {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <Wordmark />
        <div className="finder">
          <Search />
        </div>
        <div className="nav__end">
          <nav aria-label="Primary" className="nav__links">
            <a href={EXAMPLE_APP_URL}>Example app</a>
            <a href={docsUrl()} aria-current={current === "docs" ? "true" : undefined}>
              Docs
            </a>
            <a href={GITHUB_URL}>GitHub</a>
          </nav>
          <AppearanceControls />
        </div>
      </div>
    </header>
  );
}

function Wordmark() {
  return (
    <a className="wordmark" href={import.meta.env.BASE_URL} aria-label="Ajrak home">
      <svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">
        <polygon
          className="wordmark__tile"
          points="24.00,1.00 30.74,7.74 40.26,7.74 40.26,17.26 47.00,24.00 40.26,30.74 40.26,40.26 30.74,40.26 24.00,47.00 17.26,40.26 7.74,40.26 7.74,30.74 1.00,24.00 7.74,17.26 7.74,7.74 17.26,7.74"
        />
        <polygon
          className="wordmark__star"
          points="28.97,11.99 28.38,19.62 36.01,19.03 30.20,24.00 36.01,28.97 28.38,28.38 28.97,36.01 24.00,30.20 19.03,36.01 19.62,28.38 11.99,28.97 17.80,24.00 11.99,19.03 19.62,19.62 19.03,11.99 24.00,17.80"
        />
      </svg>
      Ajrak
    </a>
  );
}
