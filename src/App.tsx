import InstitutionalFooter from "./components/InstitutionalFooter";
import { PublicProfileAnchors } from "./components/PublicProfileLinks";
import { PageTranslationProvider, PageTranslationStatus } from "./i18n/PageTranslation";
import { PageLanguageLink } from "./components/PageLanguageLink";
import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Lenis from "lenis";
import Home from "./pages/HomeCanonical";
import NotFound from "./components/NotFound";
import Columns from "./pages/Columns";
import ArticleArchive from "./pages/ArticleArchive";
import { BookDetailPage, BooksPage, PublishedWorksPage } from "./pages/PublicationLibrary";
import Problems from "./pages/Problems";
import ProblemDetail from "./pages/ProblemDetail";
import Start from "./pages/Start";
import GovernanceNavigator from "./pages/GovernanceNavigator";
import Method from "./pages/Method";
import Engagement from "./pages/Engagement";
import { AboutPage, EricPage, InstitutionsPage, PrivacyPage, ProfessionalBoundaryPage } from "./pages/InstitutionalPages";
import { STT_OFFICIAL_LOGO_SRC, STT_LOGO_ALT, STT_MASTHEAD_SRCSET } from "./sttLogo";
import { applyGovernedMetadata } from "./seo";
import { EnglishAbout, EnglishEngagement, EnglishHome, EnglishMethod, EnglishShell, EnglishStart } from "./pages/EnglishFoundation";
import { JapaneseAbout, JapaneseEngagement, JapaneseHome, JapaneseMethod, JapaneseShell, JapaneseStart } from "./pages/JapaneseFoundation";
import { KoreanAbout, KoreanEngagement, KoreanHome, KoreanMethod, KoreanShell, KoreanStart } from "./pages/KoreanFoundation";
import { ResearchOverview, ResearchPaperPage } from "./pages/ResearchPapers";
import EricLocalized from "./pages/EricLocalized";
import { LocalizedInsights, LocalizedProblems } from "./pages/LocalizedFoundationPages";

type ShellProps = { children: ReactNode };

const HUMANISTIC_INTERVIEW_URL = "/humanistic-interview/";
const GCSDA_URL = "https://gcsda-governance.vercel.app/";
const STT_LINE_ADD_FRIEND_URL = "https://line.me/R/ti/p/%40783xkknh";

const PRIMARY_NAVIGATION = [
  { label: "你正在面對什麼", path: "/problems" },
  { label: "STT 如何判讀", path: "/how-stt-works" },
  { label: "治理委任", path: "/engagement" },
  { label: "研究與出版", path: "/insights" },
  { label: "莊鈞翔博士", path: "/eric-chuang" },
  { label: "受訪者專區", path: HUMANISTIC_INTERVIEW_URL },
  { label: "關於 STT", path: "/about" },
] as const;

const SECONDARY_NAVIGATION = [
  { label: "機構合作", path: "/institutions" },
] as const;

function ExternalRedirect({ url }: { url: string }) {
  useEffect(() => { window.location.replace(url); }, [url]);
  return <div className="stt-g0-redirect">正在前往外部頁面…</div>;
}

function enforceHeadingTypography(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("h1,h2,h3").forEach((heading) => {
    if (heading.closest("[data-preserve-source]")) return;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if (node.textContent?.includes("。")) {
        node.textContent = node.textContent.replace(/。/g, "");
      }
    }
  });
}

export function PublicShell({ children }: ShellProps) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const publicationPage = location.pathname === "/books" || location.pathname.startsWith("/books/") || location.pathname === "/research" || location.pathname.startsWith("/research/") || location.pathname === "/columns" || location.pathname.startsWith("/columns/");

  useLayoutEffect(() => {
    if (location.pathname === "/projects") return;
    const main = document.getElementById("main-content");
    if (!main) return;
    const enforce = () => enforceHeadingTypography(main);
    enforce();
    const observer = new MutationObserver(enforce);
    observer.observe(main, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        let id = location.hash.slice(1);
        try { id = decodeURIComponent(id); } catch { /* Keep the literal fragment. */ }
        const target = document.getElementById(id);
        if (target) { target.scrollIntoView({ block: "start", behavior: "instant" }); return; }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => { applyGovernedMetadata(location.pathname); }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    document.querySelector<HTMLAnchorElement>("#stt-g0-mobile-menu a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMenuOpen(false);
      document.querySelector<HTMLButtonElement>(".stt-g0-menu-button")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="stt-g0-shell">
      <a className="site-skip-link" href="#main-content">跳至主要內容</a>
      <header className="stt-g0-header">
        <div className="stt-g0-header__inner">
          <Link to="/" className="stt-g0-brand" aria-label="STT Governance｜策略智庫智慧治理 首頁"><img src={STT_OFFICIAL_LOGO_SRC} srcSet={STT_MASTHEAD_SRCSET} sizes="338px" alt={STT_LOGO_ALT} width={7680} height={1897} decoding="sync" fetchPriority="high" /></Link>
          <nav className="stt-g0-desktop-nav" aria-label="主要導覽">
            {PRIMARY_NAVIGATION.map((item) => (
              <NavLink key={item.path} to={item.path} reloadDocument={item.path === HUMANISTIC_INTERVIEW_URL}
                className={({ isActive }) => `stt-g0-nav-link${isActive || (item.path === "/insights" && publicationPage) ? " is-active" : ""}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/start" className="stt-g0-primary-cta">開始治理判讀</Link>
          <div className="stt-g0-lang-cluster" aria-label="語言切換">
            <PageLanguageLink hrefLang="en" lang="en" aria-label="Switch to English">EN</PageLanguageLink>
            <PageLanguageLink hrefLang="ja" lang="ja" aria-label="日本語に切り替える">日本語</PageLanguageLink>
            <PageLanguageLink hrefLang="ko" lang="ko" aria-label="한국어로 전환">한국어</PageLanguageLink>
          </div>
          <button type="button" className="stt-g0-menu-button" aria-label={menuOpen ? "關閉選單" : "開啟選單"} aria-expanded={menuOpen} aria-controls="stt-g0-mobile-menu" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="stt-g0-mobile-menu" className="stt-g0-mobile-menu" aria-label="行動版導覽">
            <div className="stt-g0-mobile-menu__inner">
              <div className="stt-g0-mobile-menu__primary">
                {PRIMARY_NAVIGATION.map((item, index) => (
                  <NavLink key={item.path} to={item.path} reloadDocument={item.path === HUMANISTIC_INTERVIEW_URL}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.label}</strong></NavLink>
                ))}
              </div>
              <div className="stt-g0-mobile-menu__secondary">
                {SECONDARY_NAVIGATION.map((item) => <NavLink key={item.path} to={item.path}>{item.label}</NavLink>)}
                <Link to="/start">開始治理判讀</Link>
                <PageLanguageLink hrefLang="en" lang="en">English</PageLanguageLink>
                <PageLanguageLink hrefLang="ja" lang="ja">日本語</PageLanguageLink>
                <PageLanguageLink hrefLang="ko" lang="ko">한국어</PageLanguageLink>
              </div>
            </div>
          </nav>
        )}
      </header>
      <PageTranslationStatus />
      <main id="main-content" tabIndex={-1} className="stt-g0-main">{children}</main>
      {["/columns/news","/columns/legal"].includes(location.pathname) && (
        <aside aria-label="STT Governance NEWS" style={{maxWidth:1100,width:"calc(100% - 40px)",margin:"40px auto",padding:0}}>
          <img src="/identity/20261217/stt-news.png" alt="STT Governance NEWS｜策略智庫電子報｜策略智庫智慧治理" width={1536} height={512} loading="eager" style={{display:"block",width:"100%",height:"auto",objectFit:"contain"}} />
        </aside>
      )}
      {["/about","/en/about","/ja/about","/ko/about"].includes(location.pathname) && (
        <aside aria-label="STT Governance 品牌識別" style={{maxWidth:900,width:"calc(100% - 40px)",margin:"40px auto",padding:0}}>
          <img src="/identity/20261217/stt-social.png" alt="STT Governance NEWS｜策略智庫電子報｜策略智庫智慧治理" width={1200} height={630} loading="eager" style={{display:"block",width:"100%",height:"auto",objectFit:"contain"}} />
        </aside>
      )}
      <InstitutionalFooter
        name="STT Governance｜策略智庫智慧治理"
        description="治理判讀與制度設計"
        navigationLabel="頁尾導覽"
        utilitiesLabel="網站資訊"
        languageLabel="語言"
        groups={[
          { title: "認識與合作", links: <>
              <Link to="/eric-chuang">莊鈞翔博士</Link>
              <Link to="/institutions">機構合作</Link>
              <a href={HUMANISTIC_INTERVIEW_URL}>受訪者專區｜二十題訪談準備</a>
            </> },
          { title: "著作與專欄", links: <>
              <Link to="/insights">研究與出版</Link>
              <Link to="/books">電子書與出版</Link>
              <Link to="/columns/legal">法律專欄</Link>
              <Link to="/columns/humanistic">人文地景產專欄</Link>
            </> },
          { title: "聯絡與平台", links: <>
              <a href={STT_LINE_ADD_FRIEND_URL} target="_blank" rel="noopener noreferrer">STT LINE 官方帳號（治理聯絡） ↗</a>
              <PublicProfileAnchors />
              <a href={GCSDA_URL} target="_blank" rel="noreferrer">GCSDA｜中華企業策略永續發展學會 ↗</a>
            </> },
        ]}
        utilities={<>
          <Link to="/navigator">治理導航</Link>
          <Link to="/privacy">隱私</Link>
          <Link to="/professional-boundary">專業服務邊界</Link>
        </>}
        languages={<>
          <PageLanguageLink hrefLang="en" lang="en">English</PageLanguageLink>
          <PageLanguageLink hrefLang="ja" lang="ja">日本語</PageLanguageLink>
          <PageLanguageLink hrefLang="ko" lang="ko">한국어</PageLanguageLink>
        </>}
      />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/en" element={<EnglishHome />} />
      <Route path="/en/" element={<EnglishHome />} />
      <Route path="/en/problems" element={<LocalizedProblems />} />
      <Route path="/en/insights" element={<LocalizedInsights />} />
      <Route path="/en/how-stt-works" element={<EnglishMethod />} />
      <Route path="/en/engagement" element={<EnglishEngagement />} />
      <Route path="/en/about" element={<EnglishAbout />} />
      <Route path="/en/start" element={<EnglishStart />} />
      <Route path="/ja" element={<JapaneseHome />} />
      <Route path="/ja/" element={<JapaneseHome />} />
      <Route path="/ja/problems" element={<LocalizedProblems />} />
      <Route path="/ja/insights" element={<LocalizedInsights />} />
      <Route path="/ja/how-stt-works" element={<JapaneseMethod />} />
      <Route path="/ja/engagement" element={<JapaneseEngagement />} />
      <Route path="/ja/about" element={<JapaneseAbout />} />
      <Route path="/ja/start" element={<JapaneseStart />} />
      <Route path="/ko" element={<KoreanHome />} />
      <Route path="/ko/" element={<KoreanHome />} />
      <Route path="/ko/problems" element={<LocalizedProblems />} />
      <Route path="/ko/insights" element={<LocalizedInsights />} />
      <Route path="/ko/how-stt-works" element={<KoreanMethod />} />
      <Route path="/ko/engagement" element={<KoreanEngagement />} />
      <Route path="/ko/about" element={<KoreanAbout />} />
      <Route path="/ko/start" element={<KoreanStart />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/governance.html" element={<Navigate to="/problems" replace />} />
      <Route path="/problems" element={<Problems />} />
      <Route path="/problems/:id" element={<ProblemDetail />} />
      <Route path="/how-stt-works" element={<Method />} />
      <Route path="/engagement" element={<Engagement />} />
      <Route path="/insights" element={<Columns />} />
      <Route path="/books" element={<BooksPage />} />
      <Route path="/books/:slug" element={<BookDetailPage />} />
      <Route path="/columns" element={<PublishedWorksPage />} />
      <Route path="/columns/articles/:id" element={<ArticleArchive />} />
      <Route path="/columns/legal" element={<PublishedWorksPage series="legal" />} />
      <Route path="/columns/humanistic" element={<PublishedWorksPage series="humanistic" />} />
      <Route path="/columns/news" element={<PublishedWorksPage series="news" />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/en/eric-chuang" element={<EricLocalized lang="en" />} />
      <Route path="/ja/eric-chuang" element={<EricLocalized lang="ja" />} />
      <Route path="/ko/eric-chuang" element={<EricLocalized lang="ko" />} />
      <Route path="/eric-chuang" element={<EricPage />} />
      <Route path="/institutions" element={<InstitutionsPage />} />
      <Route path="/navigator" element={<GovernanceNavigator />} />
      <Route path="/start" element={<Start />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/professional-boundary" element={<ProfessionalBoundaryPage />} />
      <Route path="/research" element={<ResearchOverview />} />
      <Route path="/research/:slug" element={<ResearchPaperPage />} />
      <Route path="/domains" element={<Navigate to="/how-stt-works" replace />} />
      <Route path="/domains/:slug" element={<Navigate to="/how-stt-works" replace />} />
      <Route path="/projects" element={<Navigate to="/insights" replace />} />
      <Route path="/success" element={<Navigate to="/start" replace />} />
      <Route path="/publications" element={<Navigate to="/books" replace />} />
      <Route path="/insights.html" element={<Navigate to="/insights" replace />} />
      <Route path="/insights/index" element={<Navigate to="/insights" replace />} />
      <Route path="/papers" element={<Navigate to="/insights" replace />} />
      <Route path="/stt" element={<Navigate to="/about" replace />} />
      <Route path="/about.html" element={<Navigate to="/about" replace />} />
      <Route path="/institution/eric-chuang" element={<Navigate to="/eric-chuang" replace />} />
      <Route path="/cooperation" element={<Navigate to="/engagement" replace />} />
      <Route path="/contact.html" element={<Navigate to="/start" replace />} />
      <Route path="/humanistic-20q" element={<ExternalRedirect url={HUMANISTIC_INTERVIEW_URL} />} />
      <Route path="/institution/gcsda" element={<ExternalRedirect url={GCSDA_URL} />} />
      <Route path="/gcsda.html" element={<ExternalRedirect url={GCSDA_URL} />} />
      <Route path="/internal-compliance" element={<Navigate to="/books/internal-compliance" replace />} />
      <Route path="/internal-compliance/pillars" element={<Navigate to="/books/internal-compliance" replace />} />
      <Route path="/internal-compliance/simulator" element={<Navigate to="/problems" replace />} />
      <Route path="/internal-compliance/academic" element={<Navigate to="/insights" replace />} />
      <Route path="/internal-compliance/publication" element={<Navigate to="/books/internal-compliance" replace />} />
      <Route path="/governance/corporate" element={<Navigate to="/problems" replace />} />
      <Route path="/governance/corporate/modules" element={<Navigate to="/problems" replace />} />
      <Route path="/governance/corporate/simulator" element={<Navigate to="/problems" replace />} />
      <Route path="/governance/corporate/academic" element={<Navigate to="/insights" replace />} />
      <Route path="/governance/family" element={<Navigate to="/problems#family-succession" replace />} />
      <Route path="/governance/family/framework" element={<Navigate to="/problems#family-succession" replace />} />
      <Route path="/governance/family/stages" element={<Navigate to="/problems#family-succession" replace />} />
      <Route path="/governance/family/academic" element={<Navigate to="/insights" replace />} />
      <Route path="/governance/digital" element={<Navigate to="/problems#ai-decision-governance" replace />} />
      <Route path="/governance/digital/features" element={<Navigate to="/problems#ai-decision-governance" replace />} />
      <Route path="/governance/digital/console" element={<Navigate to="/problems#ai-decision-governance" replace />} />
      <Route path="/governance/digital/academic" element={<Navigate to="/insights" replace />} />
      <Route path="/governance/esgai" element={<Navigate to="/problems#ai-decision-governance" replace />} />
      <Route path="/legal" element={<Navigate to="/professional-boundary" replace />} />
      <Route path="/legal/privacy" element={<Navigate to="/privacy" replace />} />
      <Route path="/legal/ai-usage-disclosure" element={<Navigate to="/professional-boundary" replace />} />
      <Route path="/legal/:slug" element={<Navigate to="/professional-boundary" replace />} />
      <Route path="/digital-product-policy" element={<Navigate to="/professional-boundary" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function AppFrame() {
  const location = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2, lerp: 0.09 });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);
  const isEnglish = location.pathname === "/en" || location.pathname.startsWith("/en/");
  const isJapanese = location.pathname === "/ja" || location.pathname.startsWith("/ja/");
  const isKorean = location.pathname === "/ko" || location.pathname.startsWith("/ko/");
  if (isEnglish) return <EnglishShell><AppRoutes /></EnglishShell>;
  if (isJapanese) return <JapaneseShell><AppRoutes /></JapaneseShell>;
  if (isKorean) return <KoreanShell><AppRoutes /></KoreanShell>;
  return <PublicShell><AppRoutes /></PublicShell>;
}
export default function App() { return <BrowserRouter><PageTranslationProvider><AppFrame /></PageTranslationProvider></BrowserRouter>; }
