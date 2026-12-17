import { useLocation } from "react-router-dom";
import translations from "../i18n/publicationTranslations.json";
import "./public-profile-links.css";

const profiles = {
  vocus: "https://vocus.cc/salon/STTGovernance",
  linkedin: "https://www.linkedin.com/in/stt-governance/",
  substack: "https://substack.com/@sttnews",
  lineToday: "https://liff.line.me/1454987169-1WAXAP3K/v3/user/UZGV6KM4?utm_source=copyshare",
};

const navigationLabels = {
  zh: "公開專欄與個人檔案",
  en: "Columns and author profile",
  ja: "コラムと著者プロフィール",
  ko: "칼럼 및 저자 프로필",
};

function useProfileLanguage() {
  const { pathname, search } = useLocation();
  const selected = pathname.match(/^\/(en|ja|ko)(?:\/|$)/)?.[1] ?? new URLSearchParams(search).get("lang");
  return selected === "en" || selected === "ja" || selected === "ko" ? selected : "zh";
}

export function PublicProfileAnchors() {
  const language = useProfileLanguage();
  const names = language === "zh" ? undefined : translations[language];
  const salon = names?.["STT 方格子沙龍"] ?? "STT 方格子沙龍";
  const profile = names?.["莊鈞翔博士的 LinkedIn"] ?? "莊鈞翔博士的 LinkedIn";
  const newsletter = names?.["LINE TODAY｜策略智庫電子報"] ?? "LINE TODAY｜策略智庫電子報";

  return (
    <>
      <a data-stt-no-translate="true" href={profiles.vocus} target="_blank" rel="noopener noreferrer">
        {salon} <span aria-hidden="true">↗</span>
      </a>
      <a data-stt-no-translate="true" href={profiles.linkedin} target="_blank" rel="noopener noreferrer">
        {profile} <span aria-hidden="true">↗</span>
      </a>
      <a data-stt-no-translate="true" href={profiles.substack} target="_blank" rel="noopener noreferrer">Substack · STT NEWS <span aria-hidden="true">↗</span></a>
      <a data-stt-no-translate="true" href={profiles.lineToday} target="_blank" rel="noopener noreferrer">
        {newsletter} <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}

export default function PublicProfileLinks({ id }: { id?: string }) {
  const language = useProfileLanguage();
  return (
    <nav id={id} className="stt-public-profiles" aria-label={navigationLabels[language]} data-stt-no-translate="true">
      <PublicProfileAnchors />
    </nav>
  );
}
