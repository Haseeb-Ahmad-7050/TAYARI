import { memo, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import "./AppShell.css";

const NAV_ITEMS = [
  { id: "Dashboard", labelKey: "nav.dashboard" },
  { id: "Practice", labelKey: "nav.practice" },
  { id: "MockTest", labelKey: "nav.mockTests" },
  { id: "Performance", labelKey: "nav.performance" },
  { id: "Profile", labelKey: "nav.profile" },
];

const LIVE_PAGES = new Set([
  "Dashboard",
  "Practice",
  "Performance",
  "Profile",
  "MockTest",
  "PastPaperViewer",
  "PastPaperTest",
]);

const pageImports = {
  Dashboard: () => import("./Dashboard.jsx"),
  Practice: () => import("./Practice.jsx"),
  Performance: () => import("./Performance.jsx"),
  MockTest: () => import("./MockTest.jsx"),
  Profile: () => import("./Profile.jsx"),
  PastPaperViewer: () => import("./PastPaperViewer.jsx"),
  PastPaperTest: () => import("./PastPaperTest.jsx"),
};

const NavLink = memo(function NavLink({ item, label, isActive, isLive, onNavigate, onPreload }) {
  const handleClick = useCallback((e) => {
    e.preventDefault();
    if (isLive) onNavigate(item.id);
  }, [isLive, onNavigate, item.id]);

  const handleEnter = useCallback(() => {
    if (isLive) onPreload(item.id);
  }, [isLive, item.id, onPreload]);

  return (
    <button
      type="button"
      className={`sidebar__link${isActive ? " sidebar__link--active" : ""}`}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      onFocus={handleEnter}
      aria-disabled={!isLive}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </button>
  );
});

const SidebarBrand = memo(function SidebarBrand() {
  const { t } = useLanguage();
  return (
    <div className="sidebar__brand">
      <span className="sidebar__brand-name">{t("brand.name")}</span>
      <span className="sidebar__brand-tagline">{t("brand.tagline")}</span>
    </div>
  );
});

const SidebarFooter = memo(function SidebarFooter() {
  const { t } = useLanguage();
  const { user } = useAuth();
  return (
    <div className="sidebar__footer">
      <span className="sidebar__role">{user?.name || t("common.student")}</span>
    </div>
  );
});

const Topbar = memo(function Topbar({ title }) {
  return (
    <header className="topbar" role="banner">
      <h1 className="topbar__title">{title}</h1>
    </header>
  );
});

export default memo(function AppShell({ active, title, onNavigate, children }) {
  const { t } = useLanguage();

  const handlePreload = useCallback((pageName) => {
    const importer = pageImports[pageName];
    if (importer) importer();
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar" role="navigation" aria-label="Main navigation">
        <div>
          <SidebarBrand />
          <nav className="sidebar__nav" aria-label="Application pages">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                item={item}
                label={t(item.labelKey)}
                isActive={item.id === active}
                isLive={LIVE_PAGES.has(item.id)}
                onNavigate={onNavigate}
                onPreload={handlePreload}
              />
            ))}
          </nav>
        </div>
        <SidebarFooter />
      </aside>

      <div className="main">
        <Topbar title={title} />
        <main id="main-content" className="content" role="main" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
});
