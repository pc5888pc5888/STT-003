import GCSDAHomeClosing from "./components/GCSDAHomeClosing";
import InstitutionalFooter from "./components/InstitutionalFooter";
// GCSDA independent institutional CIS; shared STT/GCSDA responsive and editorial design contract, with independent brand assets, content, routes and legal identity.
import GovernedHero from "./components/GovernedHero";
import "./styles/cis-page-system.css";
import { FormEvent, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { applyGcsdaMetadata } from "./gcsdaMetadata";
import GCSDAInstitutionalNavigator from "./GCSDAInstitutionalNavigator";
import {
  GCSDAEnglishAbout,
  GCSDAEnglishCharter,
  GCSDAEnglishCouncil,
  GCSDAEnglishEvents,
  GCSDAEnglishFounderChairman,
  GCSDAEnglishGovernance,
  GCSDAEnglishHome,
  GCSDAEnglishKnowledge,
  GCSDAEnglishMembership,
  GCSDAEnglishShell,
} from "./GCSDAEnglishFoundation";
import { gcsdaCharterChapters, gcsdaHistoricalEvents } from "./data/gcsdaOfficialRecords";
import "./styles/gcsda-official-records.css";
import "./styles/gcsda-accessibility.css";
import "./styles/gcsda-founder-editorial.css";
import gcsdaLogo0 from "./gcsda-logo-parts/part0";
import gcsdaLogo1 from "./gcsda-logo-parts/part1";
import gcsdaLogo2 from "./gcsda-logo-parts/part2";
import gcsdaLogo3 from "./gcsda-logo-parts/part3";
import gcsdaLogo4 from "./gcsda-logo-parts/part4";
import gcsdaLogo5 from "./gcsda-logo-parts/part5";

const STT_URL = "https://stt-003.vercel.app/";
const LINE_URL = "https://line.me/R/ti/p/%40387nbnjs";
const GCSDA_LINE_QR_SRC = "/line/gcsda-line-qr.svg";
const GCSDA_HEADER_LOGO_DATA =
  "data:image/webp;base64," +
  gcsdaLogo0 + gcsdaLogo1 + gcsdaLogo2 + gcsdaLogo3 + gcsdaLogo4 + gcsdaLogo5;
const GCSDA_COUNCIL_PHOTO_SRC = "/images/gcsda-council-owner-efddb81d49e4.png";

const TITLE_BREAK_MARKS = ["，", "；", "：", "！", "？", "｜", ",", ";", ":", "!", "?", "|"] as const;

function splitBalancedTitle(title:string){
  const text=title.trim();
  const candidates:{index:number;score:number}[]=[];
  for(let i=0;i<text.length-1;i+=1){
    if(!TITLE_BREAK_MARKS.includes(text[i] as (typeof TITLE_BREAK_MARKS)[number])) continue;
    const left=text.slice(0,i+1).trim();
    const right=text.slice(i+1).trim();
    if(!left||!right) continue;
    const ratio=Math.min(left.length,right.length)/Math.max(left.length,right.length);
    const score=Math.abs((i+1)-text.length/2)+(ratio<0.45?10:0);
    candidates.push({index:i,score});
  }
  if(!candidates.length) return [text];
  candidates.sort((a,b)=>a.score-b.score||b.index-a.index);
  const i=candidates[0].index;
  return [text.slice(0,i+1).trim(),text.slice(i+1).trim()];
}

const pageVisuals:Record<string,string|undefined>={
  "/":"/visual-bank/gcsda/001.webp",
  "/about":"/visual-bank/gcsda/002.webp",
  "/founder-chairman":"/visual-approved/portraits-20261222/gcsda-founder-hands-in-pockets-original.webp",
  "/governance":"/visual-bank/gcsda/003.webp",
  "/council":"/visual-bank/gcsda/004.webp",
  "/membership":"/visual-bank/gcsda/005.webp",
  "/events":"/visual-bank/gcsda/006.webp",
  "/knowledge":"/visual-bank/gcsda/007.webp",
  "/charter":"/visual-bank/gcsda/008.webp",
  "/privacy":undefined,
};

const pageDescriptions:Record<string,string>={
  "/":"中華企業策略永續發展學會連結企業、專業與學術，透過正式組織、章程、會員共同體與跨域交流，累積治理知識與實務連結。",
  "/about":"認識中華企業策略永續發展學會的成立宗旨、法定身分與治理定位。",
  "/founder-chairman":"認識中華企業策略永續發展學會創會理事長莊鈞翔博士之學會角色、治理與研究脈絡。",
  "/governance":"了解中華企業策略永續發展學會的會員大會、理事會、監事會與第一屆理監事治理架構。",
  "/council":"了解策略治理聯席會的議題導向、專業邊界與跨域治理交流定位。",
  "/membership":"了解中華企業策略永續發展學會會員資格、會費與入會程序。",
  "/events":"查閱中華企業策略永續發展學會會員大會、理監事會與正式活動紀錄。",
  "/knowledge":"查閱中華企業策略永續發展學會之企業策略、治理、法遵、風險控管與永續知識內容。",
  "/charter":"完整閱讀中華企業策略永續發展學會章程六章三十八條，及法定立案資訊與會務公告。",
  "/privacy":"中華企業策略永續發展學會網站之會員聯絡、會務與資料使用說明。",
};

const navItems = [
  ["關於學會", "/about"],
  ["創會理事長", "/founder-chairman"],
  ["組織治理", "/governance"],
  ["策略治理聯席會", "/council"],
  ["會員與入會", "/membership"],
  ["活動與大會", "/events"],
  ["知識與研究", "/knowledge"],
  ["章程與公告", "/charter"],
] as const;

const ZH_TO_EN:Record<string,string>={
  "/":"/en",
  "/about":"/en/about",
  "/founder-chairman":"/en/founder-chairman",
  "/governance":"/en/governance",
  "/council":"/en/council",
  "/membership":"/en/membership",
  "/events":"/en/events",
  "/knowledge":"/en/knowledge",
  "/charter":"/en/charter",
};

const directory = [
  ["創會理事長", "莊鈞翔博士", "中華企業策略永續發展學會 創辦人"],
  ["副理事長", "范英峰", "鎂宥新工程有限公司 總經理"],
  ["秘書長", "黃朝福 會計師", "朝陽會計師事務所 所長"],
  ["常務理事", "陳錚程", ""],
  ["理事", "謝秉錡 律師", "謝秉錡律師事務所 主持律師"],
  ["理事", "高毓謙 律師", "博理法律事務所"],
  ["理事", "林柏劭 律師", "欣成法律事務所 主持律師"],
  ["理事", "賴祺元 律師", "賴祺元律師事務所 所長"],
  ["理事", "劉煒達 律師", "亞森銧國際法律事務所 所長"],
  ["理事", "林政男 律師", "上海申浩律師事務所 合夥律師"],
  ["候補理事", "游筑雅", ""],
  ["常務監事", "廖經舜", ""],
  ["監事", "李克成 建築師", ""],
  ["監事", "林家豪", ""],
  ["候補監事", "陳冠宏", ""],
] as const;

const councilPhotoMembers = [
  ["01", "林柏劭 律師", "理事", "欣成法律事務所 主持律師"],
  ["02", "林政男 律師", "理事", "上海申浩律師事務所 合夥律師"],
  ["03", "劉煒達 律師", "理事", "亞森銧國際法律事務所 所長"],
  ["04", "莊鈞翔博士", "創會理事長", "中華企業策略永續發展學會 創辦人"],
  ["05", "高毓謙 律師", "理事", "博理法律事務所"],
  ["06", "黃朝福 會計師", "秘書長", "朝陽會計師事務所 所長"],
  ["07", "謝秉錡 律師", "理事", "謝秉錡律師事務所 主持律師"],
  ["08", "賴祺元 律師", "理事", "賴祺元律師事務所 所長"],
] as const;

const founderDomains = [
  ["企業治理與重大決策", "關注企業在重大選擇中的權力、責任、風險與制度安排。"],
  ["公司治理與法遵", "從治理結構與內部合規角度，理解制度如何進入組織決策。"],
  ["家族治理與企業接班", "研究家族價值、接班安排與跨世代治理的長期秩序。"],
  ["策略與營運治理", "將企業策略、營運風險與組織責任放在同一治理脈絡中理解。"],
  ["永續與減碳治理", "連結 ESG、減碳管理與企業長期治理能力。"],
  ["AI 與數位治理", "關注 AI 能力、限制、人機責任與企業數位治理邊界。"],
] as const;

const founderSelectedBackground: ReadonlyArray<readonly [string, ReactNode]> = [
  ["AI／數位治理", <>深耕前沿 AI 架構與動態工作流治理，已實質推進並完成 <strong>21 項 Anthropic AI / Claude 核心技術學程</strong>（涵蓋 Platform、Code、API、Amazon Bedrock、Google Vertex AI、AI Fluency、MCP、Agent Skills 與 Subagents ），並取得 <strong>Google for Education | Gemini Certified Educator</strong> 專家資格。</>],
  ["永續／減碳", <>聚焦企業綠色轉型與淨零路徑，具備<strong>永續發展碳管理（SDCMM）甲級管理師</strong>、<strong>ESG 不動產淨零（RENZM）甲級管理師</strong>，以及<strong>中華經濟研究院綠色經濟研究中心減碳管理師</strong>等實質專業資格。</>],
  ["法遵／勞資治理", <>落實法律架構於組織實務的合規重構，具備<strong>兩岸勞資法務管理甲級管理師</strong>資歷；相關專業訓練課程均通過 <strong>TÜV Rheinland（德國萊因）</strong> 之嚴謹審查與認證。</>],
] as const;

const founderPositions = [
  "策略智庫數媒出版｜創辦人暨執行長",
  "策略智庫數媒新聞｜法遵長暨營運長",
  "策略智庫數媒新聞｜專家評論發行人",
  "中華企業策略永續發展學會｜創會理事長",
  "臺灣厝文化發展協會｜永續長",
  "數位媒體法遵暨審查委員會｜主委",
  "Ｍ傳媒法律策略專欄｜特約評論",
  "逢甲大學商學院｜兼任助理教授",
] as const;

const founderSelectedPublications = [
  "內在法遵 Internal Compliance｜為你的內心，打造一座不可侵犯的至聖所",
  "內在法遵 AI Governance｜為你的未來，建立人機共治的憲制秩序",
  "內在法遵 Family Governance ｜為你的家族，留下比財富更能穿越世代的秩序",
  "2026 永續家族治理實務錄",
  "臺灣企業接班人的佈局規劃與傳承家族價值",
] as const;

const charterHighlights = [
  ["宗旨", "推廣公司治理法遵精神，促進企業智庫策略有效應用，建構企業界、民間團體及學術界之跨界交流平台，強化風險控管並提升企業永續發展動能。"],
  ["策略圭臬", "策略為先、治理為本、管理為終。"],
  ["組織區域", "以全國行政區域為組織區域，主管機關為內政部。"],
  ["理事會", "理事 9 人，含常務理事 3 人，其中 1 人為理事長、1 人為副理事長；候補理事 1 人。"],
  ["監事會", "監事 3 人、候補監事 1 人、常務監事 1 人。"],
  ["任期", "理事、監事均為無給職，任期二年。"],
] as const;

function Styles(){return <style>{`
  html,body,#root{margin:0;background:#fbfaf7!important;color:#2c271f!important}.g4{--paper:#fbfaf7;--surface:#fffdf9;--soft:#f5efe5;--ink:#2c271f;--muted:#756c60;--gold:#b48a50;--gold2:#835c2e;--line:#ddceb8;min-height:100vh;background:var(--paper);color:var(--ink);font-family:Inter,"Noto Sans TC",system-ui,sans-serif}.g4 *{box-sizing:border-box}.g4-wrap{max-width:1220px;margin:auto;padding:0 30px}.g4-head{position:sticky;top:0;z-index:60;height:92px;background:rgba(255,253,249,.98);border-bottom:1px solid rgba(180,138,80,.24);backdrop-filter:blur(12px)}.g4-headin{height:92px;display:flex;align-items:center}.g4-brand{border:0;background:transparent;padding:0;text-align:left;color:var(--ink);cursor:pointer;text-decoration:none}.g4-brand{width:340px;height:70px;display:flex;align-items:center;flex:0 0 340px}.g4-brand img{display:block;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;object-position:left center}.g4-nav{margin-left:auto;display:flex;align-items:center}.g4-nav a{height:92px;padding:0 14px;display:inline-flex;align-items:center;border:0;background:transparent;color:#5f574e;font:500 15px/1.5 "Noto Serif TC",Georgia,serif;cursor:pointer;text-decoration:none}.g4-nav a.active{position:relative;color:var(--gold2);background:transparent!important}.g4-nav a.active:after{content:"";position:absolute;left:10px;right:10px;bottom:14px;height:2px;background:var(--gold2)}.g4-join{height:auto!important;min-height:48px!important;margin-left:14px!important;border:1px solid #9b6e38!important;border-radius:999px!important;padding:11px 22px!important;background:transparent!important;color:#805a30!important;font:500 15px/1.5 "Noto Serif TC",Georgia,serif!important;text-decoration:none!important}.g4-menu{display:none;margin-left:auto;border:0;background:transparent;color:var(--ink);cursor:pointer}.g4-lang-top{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:40px;margin-left:8px;color:var(--gold2);font:600 12px/1 Inter,"Noto Sans TC",sans-serif;text-decoration:none;border-left:1px solid var(--line);padding-left:10px}@media(max-width:1280px){.g4-lang-top{display:none}}
  .g4-home{position:relative;min-height:700px;display:flex;align-items:center;overflow:hidden;border-bottom:1px solid var(--line);background:var(--paper)}.g4-home-media{position:absolute;inset:0;background:url('/visual-bank/gcsda/001.webp') center right/cover no-repeat}.g4-home-media:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#ffffff 0%,rgba(255,255,255,.995) 20%,rgba(255,255,255,.97) 34%,rgba(255,255,255,.86) 45%,rgba(255,255,255,.62) 56%,rgba(255,255,255,.30) 67%,rgba(255,255,255,.08) 77%,rgba(255,255,255,0) 86%)}.g4-home-copy{position:relative;z-index:2;width:56%;padding:110px 0}.g4-kicker{font-size:10px;letter-spacing:.27em;color:var(--gold2)}.g4-home h1,.g4-pagehead h1{margin:20px 0 0;font:400 clamp(46px,5.2vw,74px)/1.3 "Noto Serif TC",Georgia,serif;letter-spacing:-.025em}.g4-home p,.g4-pagehead p{max-width:760px;margin-top:24px;color:var(--muted);line-height:2;font-size:15px}.g4-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}.g4-actions button,.g4-actions a{border:1px solid #b78c55;background:transparent;color:#805a30;padding:13px 18px;text-decoration:none;font-size:13px;cursor:pointer}.g4-actions .primary{background:#9b6e38;color:#fff;border-color:#9b6e38}.g4-values{background:#fffdf9;border-bottom:1px solid var(--line)}.g4-valuegrid{display:grid;grid-template-columns:repeat(4,1fr)}.g4-value{padding:30px 28px;min-height:185px;border-right:1px solid var(--line)}.g4-value:last-child{border-right:0}.g4-value span{font:400 12px Georgia,serif;color:var(--gold2)}.g4-value :is(h2,h3){margin:18px 0 0;font:400 21px/1.5 "Noto Serif TC",Georgia,serif}.g4-value p{margin:9px 0 0;color:var(--muted);font-size:13px;line-height:1.8}.g4-section{padding:94px 0;border-bottom:1px solid var(--line);background:var(--paper)}.g4-section.soft{background:linear-gradient(135deg,#f5efe5,#fbfaf7 72%)}.g4-title{margin:15px 0 0;font:400 clamp(34px,3.8vw,52px)/1.43 "Noto Serif TC",Georgia,serif}.g4-title-bilingual{white-space:nowrap!important;font-size:clamp(22px,3vw,40px)!important;letter-spacing:-.02em}.g4-title-bilingual span{font-family:Georgia,"Times New Roman",serif;font-size:.78em;letter-spacing:.015em}.g4-lead{max-width:840px;margin-top:18px;color:var(--muted);line-height:2}.g4-founder-page .g4-lead{text-indent:2em;text-align:justify;text-justify:inter-ideograph}.g4-founder-quote{max-width:980px;margin:24px 0 0;color:var(--ink);font-family:"Noto Serif TC",Georgia,serif;font-size:18px;line-height:1.9}.g4-founder-quote strong{font-weight:600}.g4-founder-page .g4-lead-intro{text-indent:0!important;margin-top:22px!important}.g4-grid{display:grid;grid-template-columns:repeat(3,1fr);margin-top:40px;border-top:1px solid var(--line);border-left:1px solid var(--line)}.g4-card{background:#fffdf9;padding:28px;min-height:205px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.g4-card span{font:11px Georgia,serif;color:var(--gold2);letter-spacing:.12em}.g4-card :is(h2,h3){font:400 22px/1.55 "Noto Serif TC",Georgia,serif;margin:16px 0 0}.g4-card p{color:var(--muted);font-size:14px;line-height:1.9}.g4-card p strong{color:var(--ink);font-weight:600}.g4-page{padding-bottom:100px}.g4-pagehead{position:relative;min-height:clamp(650px,calc(100svh - 84px),820px);display:flex;align-items:center;overflow:hidden;isolation:isolate;border-bottom:1px solid var(--line);background:var(--paper)}.g4-pagehead-media{position:absolute;inset:0;z-index:-3;width:100%;height:100%;object-fit:cover;object-position:center;display:block}.g4-pagehead-veil{position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,#ffffff 0%,rgba(255,255,255,.995) 20%,rgba(255,255,255,.97) 34%,rgba(255,255,255,.86) 45%,rgba(255,255,255,.62) 56%,rgba(255,255,255,.30) 67%,rgba(255,255,255,.08) 77%,rgba(255,255,255,0) 86%)}.g4-pagehead-inner{width:100%}.g4-pagehead-copy{width:min(54%,760px);padding:94px 0 90px}.g4-pagehead.is-medium .g4-pagehead-copy{width:min(61%,900px);max-width:900px}.g4-pagehead.is-long .g4-pagehead-copy{width:min(69%,1060px);max-width:1060px}.g4-pagehead h1{max-width:790px;margin:24px 0 0;font-size:clamp(50px,6vw,82px);line-height:1.12;letter-spacing:-.045em}.g4-pagehead.is-medium h1{max-width:900px;font-size:clamp(44px,4.3vw,62px);line-height:1.18}.g4-pagehead.is-long h1{max-width:1060px;font-size:clamp(40px,3.35vw,52px);line-height:1.24;letter-spacing:-.03em}.g4-title-line{display:block}.g4-pagehead p{max-width:760px;margin-top:24px;font-size:16px;line-height:1.95}.g4-pagehead.is-text-only{min-height:clamp(440px,55svh,590px);background:linear-gradient(180deg,rgba(180,138,80,.035),rgba(180,138,80,0) 40%),var(--paper)}.g4-pagehead.is-text-only .g4-pagehead-veil{display:none}.g4-pagehead.is-text-only .g4-pagehead-copy,.g4-pagehead.is-text-only.is-medium .g4-pagehead-copy,.g4-pagehead.is-text-only.is-long .g4-pagehead-copy{width:min(100%,980px);max-width:980px}.g4-pagehead.is-text-only h1,.g4-pagehead.is-text-only.is-medium h1,.g4-pagehead.is-text-only.is-long h1{max-width:980px}.g4-list{border-top:1px solid var(--line);margin-top:34px}.g4-row{display:grid;grid-template-columns:190px 1fr;gap:34px;padding:25px 0;border-bottom:1px solid var(--line)}.g4-row b{color:var(--gold2);font:400 14px Georgia,serif}.g4-row div{line-height:1.9;color:#5f584f}.g4-directory{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line);margin-top:34px}.g4-person{padding:25px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:#fffdf9}.g4-person small{color:var(--gold2);letter-spacing:.1em}.g4-person h3{font:400 21px "Noto Serif TC",Georgia,serif;margin:10px 0 7px}.g4-person p{margin:0;color:var(--muted);font-size:13px;line-height:1.7}.g4-event{display:grid;grid-template-columns:180px 1fr auto;gap:30px;align-items:start;padding:30px 0;border-bottom:1px solid var(--line)}.g4-event time{font:400 19px Georgia,serif;color:var(--gold2)}.g4-event h3{font:400 23px "Noto Serif TC",Georgia,serif;margin:0}.g4-event p{color:var(--muted);line-height:1.85}.g4-badge{border:1px solid #c7a16b;padding:8px 10px;font-size:10px;color:var(--gold2)}.g4-note{margin-top:34px;padding:28px;border:1px solid var(--line);background:linear-gradient(135deg,#fffdf9,#f5efe5)}.g4-note :is(h2,h3){margin:0;font:400 23px/1.5 "Noto Serif TC",Georgia,serif}.g4-note p{margin:12px 0 0;color:var(--muted);line-height:1.9}.g4-steps{counter-reset:step;margin-top:36px;border-top:1px solid var(--line)}.g4-step{display:grid;grid-template-columns:70px 1fr;gap:24px;padding:23px 0;border-bottom:1px solid var(--line)}.g4-step b{color:var(--gold2);font:400 16px Georgia,serif}.g4-step p{margin:0;color:var(--muted);line-height:1.85}.g4-final{text-align:center;padding:96px 28px;background:linear-gradient(180deg,#faf8f3,#f0e7d9);border-bottom:1px solid var(--line)}.g4-final h2{margin:16px auto 0;max-width:880px;font:400 clamp(36px,4.1vw,56px)/1.42 "Noto Serif TC",Georgia,serif}.g4-final p{max-width:740px;margin:22px auto 0;color:var(--muted);line-height:2}.g4-footer{padding:48px 0;background:#f5efe5;border-top:1px solid var(--line);color:var(--ink)}.g4-footergrid{display:grid;grid-template-columns:1fr auto;gap:35px;align-items:end}.g4-footer p{max-width:650px;color:var(--muted);line-height:1.8;font-size:13px}.g4-footer a,.g4-footer button{color:#8b622f;text-decoration:none;margin-left:18px;font-size:12px;border:0;background:transparent;cursor:pointer}.g4-drawer{position:fixed;inset:0;z-index:100;background:rgba(245,239,229,.8);backdrop-filter:blur(9px);display:flex;justify-content:flex-end}.g4-drawerpanel{width:min(430px,92vw);height:100%;background:#fffdf9;padding:86px 34px}.g4-drawerpanel>a,.g4-drawerpanel>button:not(.g4-close){width:100%;padding:17px 0;display:block;border:0;border-bottom:1px solid var(--line);background:transparent;text-align:left;font:400 18px "Noto Serif TC",Georgia,serif;color:var(--ink);text-decoration:none}.g4-close{position:absolute;right:25px;top:22px!important;width:auto!important;border:0!important}.g4-drawerpanel .g4-drawer-join{margin-top:18px!important;padding:14px 16px!important;background:#9b6e38!important;color:#fff!important;text-align:center!important;border-bottom:0!important}.g4-drawerpanel .g4-drawer-stt{margin-top:14px!important;font-size:15px!important;color:#8b622f!important}@media(max-width:1050px){.g4-nav{display:none}.g4-menu{display:block}.g4-home-media{inset:0;opacity:.5}.g4-home-media:after{background:linear-gradient(90deg,rgba(255,255,255,.99) 0%,rgba(255,255,255,.97) 19%,rgba(255,255,255,.88) 34%,rgba(255,255,255,.62) 48%,rgba(255,255,255,.26) 62%,rgba(255,255,255,.06) 74%,rgba(255,255,255,0) 84%),linear-gradient(180deg,rgba(251,250,247,.05) 0%,rgba(251,250,247,.12) 38%,rgba(251,250,247,.82) 78%,rgba(251,250,247,1) 100%)}.g4-home-copy{width:100%}.g4-pagehead{min-height:auto;align-items:flex-end}.g4-pagehead-media{object-position:68% center}.g4-pagehead-veil{background:linear-gradient(90deg,rgba(255,255,255,.99) 0%,rgba(255,255,255,.97) 19%,rgba(255,255,255,.88) 34%,rgba(255,255,255,.62) 48%,rgba(255,255,255,.26) 62%,rgba(255,255,255,.06) 74%,rgba(255,255,255,0) 84%),linear-gradient(180deg,rgba(251,250,247,.05) 0%,rgba(251,250,247,.18) 36%,rgba(251,250,247,.82) 72%,rgba(251,250,247,1) 100%)}.g4-pagehead-copy,.g4-pagehead.is-medium .g4-pagehead-copy,.g4-pagehead.is-long .g4-pagehead-copy{width:100%;max-width:none;padding:clamp(340px,56vw,520px) 0 72px}.g4-pagehead.is-text-only{min-height:auto}.g4-pagehead.is-text-only .g4-pagehead-copy,.g4-pagehead.is-text-only.is-medium .g4-pagehead-copy,.g4-pagehead.is-text-only.is-long .g4-pagehead-copy{padding:76px 0 70px}.g4-pagehead-linework{top:28%;right:50%;width:min(60vw,380px);transform:translate(50%,-50%)}.g4-valuegrid,.g4-grid,.g4-directory{grid-template-columns:repeat(2,1fr)}}@media(max-width:760px){#root .g4-title-bilingual{font-size:clamp(16px,4.35vw,21px)!important;letter-spacing:-.025em!important}#root .g4-title-bilingual span{font-size:.70em!important;letter-spacing:0!important}.g4-wrap{padding:0 20px}.g4-home{min-height:650px}.g4-home-copy{padding:90px 0}.g4-home h1{font-size:44px}.g4-pagehead-copy{padding:285px 0 54px}.g4-pagehead h1,.g4-pagehead.is-medium h1,.g4-pagehead.is-long h1{font-size:clamp(38px,10.8vw,52px);line-height:1.2}.g4-pagehead.is-text-only .g4-pagehead-copy,.g4-pagehead.is-text-only.is-medium .g4-pagehead-copy,.g4-pagehead.is-text-only.is-long .g4-pagehead-copy{padding:58px 0 52px}.g4-pagehead p{font-size:15px}.g4-valuegrid,.g4-grid,.g4-directory{grid-template-columns:1fr}.g4-value{border-right:0;border-bottom:1px solid var(--line)}.g4-row{grid-template-columns:1fr}.g4-event{grid-template-columns:1fr}.g4-footergrid{grid-template-columns:1fr}.g4-footer a,.g4-footer button{margin:0 18px 0 0}}
.g4-membership-form{margin-top:36px;border-top:1px solid var(--line)}.g4-membership-form label{display:grid;grid-template-columns:220px minmax(0,1fr);gap:28px;padding:22px 0;border-bottom:1px solid var(--line);align-items:start}.g4-membership-form label>span{font:500 15px/1.8 "Noto Serif TC",Georgia,serif;color:var(--gold2)}.g4-membership-form :is(input,select,textarea){width:100%;border:1px solid #d5c5ae;background:#fffdf9;color:var(--ink);padding:12px 14px;font:16px/1.7 "Noto Serif TC",Georgia,serif;outline:none}.g4-membership-form :is(input,select,textarea):focus{border-color:var(--gold2)}.g4-membership-form textarea{resize:vertical}.g4-membership-form button{border:1px solid #9b6e38;background:#9b6e38;color:#fff;padding:12px 20px;border-radius:999px;cursor:pointer}.g4-membership-form button:disabled{opacity:.6;cursor:wait}.g4-honeypot{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important}.g4-form-status{color:#4f6d42!important}.g4-form-error{color:#8a4f3d!important}.g4-membership-entry{padding-top:72px!important}.g4-membership-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:34px 0 46px;border-top:1px solid var(--line);border-left:1px solid var(--line)}.g4-membership-flow-item{padding:20px 18px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:#fffdf9}.g4-membership-flow-item b{display:block;color:var(--gold2);font:500 12px/1.5 Georgia,serif}.g4-membership-flow-item strong{display:block;margin-top:10px;font:500 18px/1.55 "Noto Serif TC",Georgia,serif}.g4-membership-flow-item span{display:block;margin-top:6px;color:var(--muted);font-size:14px;line-height:1.75}
.g4-membership-wizard{margin-top:0!important;border:1px solid var(--line)!important;background:#fffdf9}.g4-form-stepper{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line)}.g4-form-step-indicator{display:flex;align-items:center;gap:10px;padding:18px 20px;border-right:1px solid var(--line);color:#81776b}.g4-form-step-indicator:last-child{border-right:0}.g4-form-step-indicator em{display:grid;place-items:center;width:28px;height:28px;border:1px solid #cdbb9e;border-radius:50%;font:500 12px Georgia,serif;font-style:normal}.g4-form-step-indicator span{font:500 14px/1.5 "Noto Serif TC",Georgia,serif}.g4-form-step-indicator.is-active{color:var(--gold2);background:#f8f3ea}.g4-form-step-indicator.is-active em,.g4-form-step-indicator.is-done em{background:#9b6e38;color:#fff;border-color:#9b6e38}.g4-form-panel{padding:34px}.g4-form-panel[hidden]{display:none!important}.g4-form-intro{margin:0 0 28px!important;color:#514a42!important;font-size:16px!important;line-height:1.9!important}.g4-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.g4-form-grid label,.g4-form-textarea{display:block!important;padding:0!important;border:0!important}.g4-form-grid label.is-wide{grid-column:1/-1}.g4-form-grid label>span,.g4-form-textarea>span,.g4-form-choice-block legend{display:block;font:500 15px/1.8 "Noto Serif TC",Georgia,serif;color:var(--gold2)}.g4-membership-wizard :is(input[type=text],input[type=tel],input[type=email],input[type=url],select,textarea){margin-top:8px!important;background:#fbfaf7!important}.g4-form-choice-block{border:0;margin:26px 0;padding:0}.g4-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}.g4-choice{display:flex!important;align-items:center!important;gap:10px!important;padding:12px 14px!important;border:1px solid #ddd0bc!important;background:#fbfaf7!important}.g4-choice input,.g4-consent input{width:18px!important;height:18px!important;margin:0!important;accent-color:#9b6e38}.g4-choice span{color:#4f493f;font-size:14px}.g4-form-choice-block small{display:block;margin-top:8px;color:#81776b}.g4-form-textarea{margin-top:22px}.g4-form-nav{display:flex;justify-content:space-between;gap:12px;margin-top:30px}.g4-form-nav.is-end{justify-content:flex-end}.g4-form-nav button{border:1px solid #9b6e38;background:#9b6e38;color:#fff;padding:12px 20px;border-radius:999px;cursor:pointer}.g4-form-nav button.is-secondary{background:transparent;color:#805a30}.g4-form-summary{border-top:1px solid var(--line)}.g4-form-summary>div{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:15px 0;border-bottom:1px solid var(--line)}.g4-form-summary span{color:#8a6237}.g4-form-summary strong{font-weight:400;line-height:1.8}.g4-form-notice{margin-top:24px;padding:18px 20px;background:#f8f3ea;border-left:3px solid #9b6e38}.g4-form-notice strong{color:#805a30}.g4-form-notice p{margin:7px 0 0!important}.g4-consent{display:flex!important;grid-template-columns:none!important;gap:12px!important;align-items:flex-start!important;padding:14px 0!important;border:0!important}.g4-consent span{font:400 15px/1.8 "Noto Serif TC",Georgia,serif!important;color:#514a42!important}.g4-privacy-mini{font-size:13px!important;color:#766e64!important}.g4-membership-contact{margin-top:20px}
.g4-line-entry{display:grid;grid-template-columns:minmax(0,1fr) 188px;gap:42px;align-items:center;margin-top:34px;padding:30px 32px;border:1px solid var(--line);background:#fffdf9}.g4-line-entry h2{margin:12px 0 0;font:400 30px/1.5 "Noto Serif TC",Georgia,serif}.g4-line-entry p{margin:14px 0 0;color:var(--muted);font-size:15px;line-height:1.95}.g4-line-boundary{font-size:13px!important;color:#766e64!important}.g4-line-qr{justify-self:end;display:grid;gap:8px;width:174px;padding:10px;border:1px solid var(--line);background:#fff;text-decoration:none;text-align:center}.g4-line-qr img{display:block;width:152px;height:152px;margin:auto;object-fit:contain}.g4-line-qr span{font:12px/1.6 Inter,"Noto Sans TC",system-ui,sans-serif;color:var(--muted)}
@media(max-width:760px){.g4-line-entry{grid-template-columns:1fr;padding:26px 20px;gap:20px}.g4-line-qr{display:none}}
/* 2026-09-27 FINAL OWNER VISUAL CORRECTION */
.g4-head,.g4-headin{height:92px!important;min-height:92px!important}
.g4-brand{width:340px!important;max-width:340px!important;height:70px!important;display:flex!important;align-items:center!important;overflow:visible!important;flex:0 0 340px!important}
.g4-brand img{display:block!important;width:auto!important;height:70px!important;max-width:340px!important;max-height:70px!important;object-fit:contain!important;object-position:left center!important}
.g4-nav a{height:92px!important;font-size:15px!important;line-height:1.5!important}
.g4-join{min-height:46px!important;padding:10px 20px!important;border-radius:999px!important;background:transparent!important;color:#805a30!important}
.g4-home-media:after,.g4-pagehead-veil{
  background:linear-gradient(90deg,
    rgba(255,255,255,1) 0%,
    rgba(255,255,255,1) 30%,
    rgba(255,255,255,.98) 38%,
    rgba(255,255,255,.88) 46%,
    rgba(255,255,255,.68) 54%,
    rgba(255,255,255,.40) 62%,
    rgba(255,255,255,.16) 70%,
    rgba(255,255,255,0) 78%)!important
}
.g4-pagehead-media{object-position:right center!important}
@media(max-width:760px){
 .g4-brand{width:min(250px,calc(100vw - 105px))!important;max-width:min(250px,calc(100vw - 105px))!important;height:58px!important;flex:0 1 auto!important}
 .g4-brand img{width:auto!important;height:58px!important;max-height:58px!important;max-width:100%!important}
}

@media(max-width:760px){.g4-brand{width:min(250px,calc(100vw - 105px));height:58px;flex:0 1 auto}.g4-brand img{width:100%;height:100%;max-width:none;max-height:none}.g4-membership-form label{grid-template-columns:1fr;gap:8px}.g4-form-stepper{grid-template-columns:repeat(2,minmax(0,1fr))}.g4-form-step-indicator{min-width:0;padding:13px 10px}.g4-form-step-indicator:nth-child(2){border-right:0}.g4-form-step-indicator:nth-child(-n+2){border-bottom:1px solid var(--line)}.g4-form-panel{padding:22px 18px}.g4-form-grid,.g4-choice-grid{grid-template-columns:1fr}.g4-form-summary>div{grid-template-columns:1fr;gap:4px}.g4-form-nav{flex-wrap:wrap}.g4-form-nav button{max-width:100%;white-space:normal}.g4-nav a.active:after{display:none}}`}</style>}

function enforceHeadingTypography(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("h1,h2,h3").forEach((heading) => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if (node.textContent?.includes("。")) {
        node.textContent = node.textContent.replace(/。/g, "");
      }
    }
  });
}

function Shell({children}:{children:ReactNode}){
  const loc=useLocation(); const[open,setOpen]=useState(false); const englishPath=ZH_TO_EN[loc.pathname]??"/en";
  useLayoutEffect(()=>{
    const main=document.getElementById("main-content");
    if(!main)return;
    const enforce=()=>enforceHeadingTypography(main);
    enforce();
    const observer=new MutationObserver(enforce);
    observer.observe(main,{childList:true,subtree:true,characterData:true});
    return()=>observer.disconnect();
  },[loc.pathname]);
  useEffect(()=>{
    const labels:Record<string,string>={
      "/":"GCSDA｜中華企業策略永續發展學會",
      "/about":"關於學會｜GCSDA",
      "/founder-chairman":"創會理事長｜莊鈞翔博士｜GCSDA",
      "/governance":"組織治理｜GCSDA",
      "/council":"策略治理聯席會｜GCSDA",
      "/membership":"會員與入會｜GCSDA",
      "/events":"活動與大會｜GCSDA",
      "/knowledge":"知識與研究｜GCSDA",
      "/charter":"章程與公告｜GCSDA",
      "/privacy":"隱私與資料使用｜GCSDA",
    };
    document.title=labels[loc.pathname]||"找不到頁面｜GCSDA";
    let meta=document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if(!meta){
      meta=document.createElement("meta");
      meta.name="description";
      document.head.appendChild(meta);
    }
    meta.content=pageDescriptions[loc.pathname]||"中華企業策略永續發展學會官方網站。";
    applyGcsdaMetadata(loc.pathname);
    setOpen(false);
    if (loc.pathname === "/membership" && loc.hash === "#membership-rules") {
      return scrollToMembershipRules();
    } else if (loc.hash === "#site-footer") {
      document.getElementById("site-footer")?.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({top:0,behavior:"auto"});
    }
  },[loc.pathname, loc.hash]);
  useEffect(()=>{
    if(!open) return;
    const panel=document.querySelector<HTMLElement>("#gcsda-mobile-menu");
    panel?.querySelector<HTMLButtonElement>("button")?.focus();
    const main=document.getElementById("main-content");
    const oldOverflow=document.body.style.overflow;document.body.style.overflow="hidden";
    if(main)main.inert=true;
    const key=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){event.preventDefault();setOpen(false);document.querySelector<HTMLButtonElement>(".g4-menu")?.focus();}
      if(event.key==="Tab"&&panel){
        const items=Array.from(panel.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));
        const first=items[0],last=items[items.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
      }
    };
    document.addEventListener("keydown",key);
    return()=>{document.removeEventListener("keydown",key);document.body.style.overflow=oldOverflow;if(main)main.inert=false;};
  },[open]);
  return <div className="g4"><a className="site-skip-link" href="#main-content">跳至主要內容</a><header className="g4-head"><div className="g4-wrap g4-headin"><Link className="g4-brand" to="/" aria-label="GCSDA｜中華企業策略永續發展學會 首頁"><img src={GCSDA_HEADER_LOGO_DATA} alt="GCSDA｜中華企業策略永續發展學會" /></Link><nav className="g4-nav" aria-label="主要導覽">{navItems.map(([l,p])=><NavLink key={p} className={({isActive})=>isActive?"active":""} to={p}>{l}</NavLink>)}</nav><Link className="g4-join g4-head-cta" to="/membership">會員與入會</Link><Link className="g4-lang-top" to={englishPath} hrefLang="en" lang="en" aria-label="Switch to English">EN</Link><button className="g4-menu" onClick={()=>setOpen(true)} aria-label="開啟選單" aria-expanded={open} aria-controls="gcsda-mobile-menu"><Menu/></button></div></header>{open&&<div className="g4-drawer" onClick={()=>setOpen(false)}><div id="gcsda-mobile-menu" role="dialog" aria-modal="true" aria-label="網站導覽" className="g4-drawerpanel" onClick={e=>e.stopPropagation()}><button className="g4-close" onClick={()=>setOpen(false)} aria-label="關閉選單"><X/></button>{navItems.map(([l,p])=><Link key={p} to={p} onClick={()=>setOpen(false)}>{l}</Link>)}<Link to={englishPath} hrefLang="en" lang="en" onClick={()=>setOpen(false)}>English</Link><a href={LINE_URL} target="_blank" rel="noopener noreferrer" onClick={()=>setOpen(false)}>GCSDA LINE 官方帳號 ↗</a><a className="g4-drawer-stt" href={STT_URL} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>STT Governance ↗</a></div></div>}<main id="main-content" tabIndex={-1}>{children}</main><InstitutionalFooter
      name="GCSDA｜中華企業策略永續發展學會"
      description="依法成立之全國性專業社團，以公司治理法遵、企業策略、風險控管、跨界交流與永續發展為核心，逐步累積正式組織與治理知識。"
      navigationLabel="頁尾導覽"
      utilitiesLabel="網站資訊"
      languageLabel="語言"
      groups={[
        { title: "學會與治理", links: <>
            <Link to="/about">關於學會</Link>
            <Link to="/founder-chairman">創會理事長</Link>
            <Link to="/governance">組織治理</Link>
            <Link to="/council">策略治理聯席會</Link>
          </> },
        { title: "會務與紀錄", links: <>
            <Link to="/membership">會員與入會</Link>
            <Link to="/events">活動與大會</Link>
            <Link to="/knowledge">知識與研究</Link>
            <Link to="/charter">章程與公告</Link>
          </> },
        { title: "聯絡與平台", links: <>
            <a href={LINE_URL} target="_blank" rel="noopener noreferrer">GCSDA LINE 官方帳號（會務聯絡） ↗</a>
            <a href={STT_URL} target="_blank" rel="noreferrer">STT Governance ↗</a>
          </> },
      ]}
      utilities={<>
        <Link to="/navigator">制度導航</Link>
        <Link to="/privacy">隱私</Link>
      </>}
      languages={<>
        <Link to={englishPath} hrefLang="en" lang="en">English</Link>
      </>}
    /></div>
}

function PageHead({eyebrow,title,subtitle,lead}:{eyebrow:string;title:string;subtitle?:string;lead:string}){const {pathname}=useLocation();return <GovernedHero kicker={eyebrow} title={title} subtitle={subtitle} lead={lead} image={pageVisuals[pathname]}/>;}

function Home(){return <><GovernedHero kicker="GCSDA · NATIONAL PROFESSIONAL ASSOCIATION · TAIWAN" title="讓策略、治理與永續，成為共同語言。" lead="中華企業策略永續發展學會連結企業、專業與學術，透過正式組織、章程、會員共同體與跨域交流，逐步累積可被延續的治理知識與實務連結。" image={pageVisuals["/"]}><Link className="cis-primary" to="/membership">申請入會</Link><Link to="/about">認識學會</Link></GovernedHero><section className="g4-values"><div className="g4-wrap g4-valuegrid">{[["01","策略為先","先理解方向與真正問題，再談資源配置。"],["02","治理為本","讓權力、責任與程序有正式制度位置。"],["03","跨域協作","不同專業保有責任邊界，再形成共同語言。"],["04","永續累積","讓活動與交流逐步沉澱為可被傳承的知識資產。"]].map(([n,t,d])=><div className="g4-value" key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p></div>)}</div></section><section className="g4-section"><div className="g4-wrap"><div className="g4-kicker">INSTITUTIONAL FOUNDATION</div><h2 className="g4-title">一個談治理的組織，本身必須先被治理。</h2><p className="g4-lead">學會以會員大會、理事會、監事會與章程形成正式組織基礎；網站呈現的治理身分、職權與會員制度，均應回到正式章程與會務文件。</p><div className="g4-grid">{[["01","正式立案","主管機關為內政部，組織區域為全國。"],["02","會員共同體","會員資格、權利義務與會費依正式章程及決議。"],["03","專業協作","連結法律、會計、策略、產業與學術，但不混淆各自責任。"]].map(x=><div className="g4-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div><div className="g4-actions"><Link to="/governance">理解組織治理 →</Link></div></div></section><section className="g4-section soft"><div className="g4-wrap"><div className="g4-kicker">MEMBERSHIP & COMMUNITY</div><h2 className="g4-title">加入的不是一項服務，而是一個治理共同體。</h2><p className="g4-lead">會員制度的核心是長期參與、共同學習、正式會務與跨域交流，而不是把學會變成商業顧問銷售入口。</p><div className="g4-actions"><Link className="primary" to="/membership">了解會員與入會</Link><Link to="/events">活動與大會</Link></div></div></section><section className="g4-section soft"><div className="g4-wrap"><div className="g4-kicker">INSTITUTIONAL NAVIGATOR</div><h2 className="g4-title">不知道制度資訊在哪裡？直接描述你想找的內容。</h2><p className="g4-lead">制度導航只協助前往正式頁面，不判定會員資格、不解釋章程效力，也不取代學會會務程序。</p><div className="g4-actions"><Link className="primary" to="/navigator">開啟制度導航 →</Link></div></div></section><section className="g4-section"><div className="g4-wrap"><div className="g4-line-entry"><div><div className="g4-kicker">OFFICIAL LINE · MEMBERSHIP & ASSOCIATION CONTACT</div><h2>GCSDA 官方 LINE</h2><p>加入中華企業策略永續發展學會官方 LINE，接收學會公告、活動資訊、會員相關訊息與網站更新。</p><div className="g4-actions"><a className="primary" href={LINE_URL} target="_blank" rel="noopener noreferrer">加入 GCSDA LINE 官方帳號 ↗</a><Link to="/membership">會員與入會</Link></div><p className="g4-line-boundary">會員資格、入會申請、章程及正式會務資訊，以學會網站與正式公告為準；LINE 為會務聯絡與網站導引渠道，不取代正式制度文件。</p></div><a className="g4-line-qr" href={LINE_URL} target="_blank" rel="noopener noreferrer" aria-label="掃描或開啟 GCSDA LINE 官方帳號"><img src={GCSDA_LINE_QR_SRC} alt="掃描 QR Code 加入 GCSDA LINE 官方帳號"/><span>桌機可掃描 QR Code</span></a></div></div></section><GCSDAHomeClosing lang="zh-Hant" /></>}

function About(){return <div className="g4-page"><PageHead eyebrow="INSTITUTIONAL IDENTITY" title="讓企業、專業與學術在治理議題上，形成可以持續對話的正式共同體。" lead="GCSDA 以公司治理法遵、企業策略、風險控管、跨界交流與永續發展為核心，透過正式社團制度，把一次性交流轉化為可以逐年累積的組織與知識。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-list">{charterHighlights.slice(0,3).map(([a,b])=><div className="g4-row" key={a}><b>{a}</b><div>{b}</div></div>)}<div className="g4-row"><b>法定立案</b><div>內政部 114/8 台內團字第 1140030747 號。</div></div></div><div className="g4-note"><h2>機構獨立性聲明｜INSTITUTIONAL INDEPENDENCE</h2><p><strong>中華企業策略永續發展學會 GCSDA 與策略智庫智慧治理 STT Governance 為各自獨立之法人主體。</strong></p><p>雙方於治理知識、活動與內容上建立策略合作；然而，<strong>GCSDA 之會員大會、理監事會、章程與法定責任均維持自主運作，不由 STT Governance 取代</strong>；同理，<strong>STT Governance</strong> 亦不因業務連結而成為 <strong>GCSDA</strong> 之法定機關，雙方權責分明。</p></div></div></section></div>}

function FounderChairman(){return <div className="g4-page g4-founder-page g4-founder-editorial">
  <PageHead
    eyebrow=""
    title="創會理事長｜莊鈞翔博士"
    subtitle="中華企業策略永續發展學會｜創會理事長"
    lead="莊鈞翔博士為中華企業策略永續發展學會創會理事長。創會的核心，不是增加一個活動平台，而是讓企業、專業與學術在治理議題上形成可以持續累積的正式共同體。"
  />

  <section className="g4-section g4-founder-section g4-founder-section--vision">
    <div className="g4-wrap g4-founder-split">
      <header className="g4-founder-sectionhead">
        <div className="g4-kicker">FOUNDING VISION</div>
        <h2 className="g4-title">創會理念｜讓專業交流進入制度</h2>
        <span className="g4-founder-rule" aria-hidden="true" />
      </header>
      <div className="g4-founder-prose">
        <p className="g4-lead">一個專業共同體能否長久，不只取決於議題的重要性，更取決於它是否具備清晰的制度、責任邊界，以及持續累積的共同語言。</p>
        <p className="g4-lead">企業面對的重大挑戰，往往超越單一專業，商業策略交織著法律、財務、家族傳承、權力配置與組織責任；隨著永續、數位與 AI 的浪潮衝擊，更使企業治理成為跨領域、跨世代與跨制度的核心課題。</p>
        <p className="g4-lead">莊鈞翔博士創立 GCSDA，旨在建立一個常設且具延續性的專業平台，使不同領域的專家在保有各自核心責任的前提下，就策略、治理、法遵、風險與永續等議題凝聚共識；學會追求的不是將多元專業混雜成某種「萬能答案」，而是讓各領域在清晰的角色邊界中，產生真正有價值的跨界協作。</p>
      </div>
    </div>
  </section>

  <section className="g4-section g4-founder-section g4-founder-section--thesis">
    <div className="g4-wrap">
      <div className="g4-founder-thesis-head">
        <div>
          <div className="g4-kicker">PROFESSIONAL & RESEARCH CONTEXT</div>
          <h2 className="g4-title">治理、策略與永續：長期問題的動態多面體</h2>
        </div>
        <p className="g4-founder-quote"><strong>「核心關切始終如一｜當企業面對重大選擇時，如何使權力、責任、制度與專業回到正確位置。」—— 莊鈞翔博士</strong></p>
      </div>
      <div className="g4-founder-thesis-copy">
        <p className="g4-lead">莊鈞翔博士長期深耕並整合跨領域實務，將複雜的企業挑戰收斂為一套可落地、可追溯並對終局後果負責的動態框架；我們深信，每項關鍵抉擇不僅必須高效執行，更須在制度下被清晰理解。</p>
        <p className="g4-lead g4-lead-intro">以此為核心，莊博士的實務關注與智慧治理架構，由以下六大板塊交織而成：</p>
      </div>
      <div className="g4-founder-domain-matrix" aria-label="六大治理板塊">
        {founderDomains.map(([title,description],index)=><article className="g4-founder-domain" key={title}>
          <div className="g4-founder-domain__meta"><span>{String(index+1).padStart(2,"0")}</span><i aria-hidden="true" /></div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>)}
      </div>
    </div>
  </section>

  <section className="g4-section g4-founder-section g4-founder-section--credentials">
    <div className="g4-wrap">
      <div className="g4-founder-credentials-intro">
        <div>
          <div className="g4-kicker">PROFESSIONAL BACKGROUND</div>
          <h2 className="g4-title g4-title-bilingual">專業背景｜<span lang="en">PROFESSIONAL BACKGROUND</span></h2>
        </div>
        <p className="g4-lead">本章節僅臚列與本學會「創會宗旨、學術脈絡及核心治理」直接關聯之代表性資歷，為秉持誠信揭露原則，所有學程研習、專業資格與認證成果，均依其客觀實質屬性分項獨立呈現；我們深信，嚴謹的資訊揭露是法遵精神的基石，更是實踐「策略為先、治理為本、管理為終」之核心。</p>
      </div>
      <div className="g4-founder-credential-grid">
        {founderSelectedBackground.map(([title,description],index)=><article className="g4-founder-credential" key={title}>
          <div className="g4-founder-credential__index">{String(index+1).padStart(2,"0")}</div>
          <h3>{title}</h3>
          <div className="g4-founder-credential__body">{description}</div>
        </article>)}
      </div>
    </div>
  </section>

  <section className="g4-section soft g4-founder-section g4-founder-section--record">
    <div className="g4-wrap g4-founder-record">
      <header className="g4-founder-record__head">
        <div className="g4-kicker">CURRENT POSITION</div>
        <h2 className="g4-title">現任職務</h2>
      </header>
      <div>
        <div className="g4-founder-record-list">{founderPositions.map((position,index)=><div className="g4-founder-record-row" key={position}><b>{String(index+1).padStart(2,"0")}</b><div>{position}</div></div>)}</div>
        <p className="g4-lead g4-founder-record-note">上述職務分屬各自機構或法人，列示僅表示莊鈞翔博士之現任職務，不代表各機構均由莊博士創設、亦不代表均屬 GCSDA 或 STT Governance 所有；Ｍ傳媒為外部第三方媒體。</p>
      </div>
    </div>
  </section>

  <section className="g4-section g4-founder-section g4-founder-section--publications">
    <div className="g4-wrap g4-founder-record">
      <header className="g4-founder-record__head">
        <div className="g4-kicker">SELECTED PUBLICATIONS</div>
        <h2 className="g4-title">代表研究與著作</h2>
      </header>
      <div className="g4-founder-record-list">{founderSelectedPublications.map((title,index)=><div className="g4-founder-record-row" key={title}><b>{String(index+1).padStart(2,"0")}</b><div>{title}</div></div>)}</div>
    </div>
  </section>

  <section className="g4-section soft g4-founder-section g4-founder-section--boundary">
    <div className="g4-wrap g4-founder-split">
      <header className="g4-founder-sectionhead">
        <div className="g4-kicker">INSTITUTIONAL BOUNDARY</div>
        <h2 className="g4-title">創會者提出方向，制度決定權力如何被使用</h2>
        <span className="g4-founder-rule" aria-hidden="true" />
      </header>
      <div className="g4-founder-prose">
        <p className="g4-lead">創會理事長代表學會成立初衷、治理方向與制度精神，但不等同於學會全部權力。GCSDA 的正式治理仍依會員大會、理事會、監事會、章程及正式會務程序運作。</p>
        <div className="g4-founder-boundary-note"><h3>GCSDA 與 STT Governance 為不同機構主體</h3><p>莊鈞翔博士同時為 STT Governance 創辦人；兩者可在治理知識、研究與內容上互相連結，但學會的會員、章程、理監事治理與法定責任仍由 GCSDA 自身制度承擔。</p></div>
      </div>
    </div>
  </section>
</div>}
function Governance(){return <div className="g4-page"><PageHead eyebrow="INSTITUTIONAL GOVERNANCE" title="學會本身先接受治理：權力來源、任期、職權與責任都應可被理解。" lead="網站公開學會正式治理架構與第一屆理監事名錄；具體人數、職權、任期與程序以章程及正式會務文件為準。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-grid">{[["01","會員大會","作為學會正式治理體系的一部分，其法定職權依章程與人民團體相關規範。"],["02","理事會","理事 9 人、常務理事 3 人；理事長、副理事長與候補理事之配置依正式章程。"],["03","監事會","監事 3 人、常務監事 1 人、候補監事 1 人；負責監察相關職權。"]].map(x=><div className="g4-card" key={x[0]}><span>{x[0]}</span><h2>{x[1]}</h2><p>{x[2]}</p></div>)}</div><div className="g4-kicker" style={{marginTop:58}}>FIRST BOARD & SUPERVISORS</div><h2 className="g4-title">第一屆理監事會</h2><div className="g4-directory">{directory.map(([role,name,title])=><div className="g4-person" key={`${role}-${name}`}><small>{role}</small><h3>{name}</h3>{title&&<p>{title}</p>}</div>)}</div><div className="g4-note"><h3>職務資訊</h3><p>名錄以學會職務為主；外部機構職銜僅在有正式公開依據時呈現，並以本人或所屬機構最新公開資訊為準。</p></div></div></section></div>}

function Council(){return <div className="g4-page"><PageHead eyebrow="STRATEGIC GOVERNANCE COUNCIL" title="跨域專業，不等於權責混同。" lead="策略治理聯席會以議題為中心，連結法律、會計、策略、產業與學術專業，在各自責任邊界內形成交流、研究與治理實務的共同語言。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-grid">{[["01","議題導向","從企業治理、策略、法遵、永續與其他正式議題出發，不以固定專家名單製造全能顧問印象。"],["02","專業邊界","不同專業者只在其資格、經驗與責任範圍內提供意見；必要時由具正式資格者承接專業工作。"],["03","紀錄與成果","正式講座、交流紀錄或研究成果完成後再公開，不以尚未發生的合作或研究裝飾網站。"]].map(x=><div className="g4-card" key={x[0]}><span>{x[0]}</span><h2>{x[1]}</h2><p>{x[2]}</p></div>)}</div><div className="g4-council-evidence" id="council-members"><div className="g4-kicker">COUNCIL COMMUNITY</div><h2 className="g4-title">策略治理聯席會成員</h2><p className="g4-lead">聯席會以跨域專業交流為核心；不同專業者仍在各自資格、職權與責任邊界內參與討論與協作。</p><figure className="g4-council-photo"><img data-gcsda-council-photo src={GCSDA_COUNCIL_PHOTO_SRC} alt="策略治理聯席會成員團體照；下方依照片由左至右列出人物姓名與職銜" width="1672" height="941" loading="eager" decoding="async"/><figcaption>策略治理聯席會成員團體照，人物辨識依照片由左至右列示如下。（學會提供）</figcaption></figure><div className="g4-kicker" style={{marginTop:34}}>PHOTO IDENTIFICATION · LEFT TO RIGHT</div><h3 className="g4-title" style={{fontSize:"clamp(26px,3vw,36px)"}}>照片人物辨識｜由左至右</h3><div className="g4-directory" data-council-photo-identification>{councilPhotoMembers.map(([n,name,role,title])=><div className="g4-person" key={n}><small>{n} · {role}</small><h3>{name}</h3><p>{title}</p></div>)}</div></div><div className="g4-note"><h2>制度界線</h2><p>策略治理聯席會屬學會之專業協作／交流機制；除非正式章程或會員大會／理事會決議另有明文，不取代會員大會、理事會或監事會之法定職權。</p></div></div></section></div>}

// Keep the existing page intact. Only an explicit membership-rules link scrolls here.
function scrollToMembershipRules(){
  const section=document.getElementById("membership-rules");
  if(!section)return;
  const target=section.querySelector<HTMLElement>(".g4-wrap")||section;
  let stopped=false;
  let frame=0;
  const align=()=>{
    if(stopped)return;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(stopped||!target.isConnected)return;
      const header=document.querySelector<HTMLElement>(".g4-head");
      const top=window.scrollY+target.getBoundingClientRect().top-(header?.getBoundingClientRect().height||0)-20;
      window.scrollTo({top:Math.max(0,top),behavior:"instant"});
    });
  };
  // The existing form resolves asynchronously and can move the section below it.
  const observer=new ResizeObserver(align);
  const main=document.getElementById("main-content");
  if(main)observer.observe(main);
  const stop=()=>{
    if(stopped)return;
    stopped=true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("wheel",stop);
    window.removeEventListener("touchstart",stop);
    window.removeEventListener("pointerdown",stop);
    window.removeEventListener("keydown",stop);
    window.removeEventListener("load",align,true);
  };
  window.addEventListener("wheel",stop,{passive:true});
  window.addEventListener("touchstart",stop,{passive:true});
  window.addEventListener("pointerdown",stop,{passive:true});
  window.addEventListener("keydown",stop);
  window.addEventListener("load",align,true);
  document.fonts.ready.then(align);
  align();
  const timer=window.setTimeout(stop,8000);
  return()=>{window.clearTimeout(timer);stop();};
}

function Membership(){
  const loc=useLocation();
  const formRef=useRef<HTMLFormElement>(null);
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({
    name:"",phone:"",email:"",line_name:"",city:"",
    organization:"",job_title:"",expertise:[] as string[],other_expertise:"",profile_url:"",
    application_source:"",referrer:"",motivation:"",participation_areas:[] as string[],professional_value:"",
    truth:false,privacy:false,"bot-field":""
  });
  const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
  const [message,setMessage]=useState("");
  const [deliveryAvailable,setDeliveryAvailable]=useState<boolean|null>(null);
  useEffect(()=>{
    let active=true;
    fetch("/api/gcsda-membership-submit",{method:"GET",headers:{"Accept":"application/json"}})
      .then(response=>response.ok?response.json():Promise.reject(new Error("capability_unavailable")))
      .then(result=>{if(active)setDeliveryAvailable(Boolean(result?.deliveryConfigured ?? (result?.resendConfigured&&result?.recipientConfigured)));})
      .catch(()=>{if(active)setDeliveryAvailable(false);});
    return()=>{active=false;};
  },[]);
  const update=(key:string,value:any)=>setForm(current=>({...current,[key]:value}));
  const toggleList=(key:"expertise"|"participation_areas",value:string)=>setForm(current=>{
    const list=current[key];
    return {...current,[key]:list.includes(value)?list.filter(item=>item!==value):[...list,value]};
  });
  const move=(next:number)=>{
    setMessage("");
    const panel=formRef.current?.querySelector<HTMLElement>(`[data-form-step="${step}"]`);
    if(panel){
      const fields=Array.from(panel.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>("input,select,textarea"));
      const invalid=fields.find(field=>field.type!=="checkbox"&&!field.checkValidity());
      if(invalid){invalid.reportValidity();return;}
    }
    if(step===2&&!form.expertise.length){setMessage("請至少選擇一項主要專業領域。");return;}
    if(step===3&&form.motivation.trim().length<50){setMessage("申請加入學會的原因請至少填寫 50 字。");return;}
    setStep(next);
    requestAnimationFrame(()=>formRef.current?.scrollIntoView({behavior:"smooth",block:"start"}));
  };
  const submit=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    setMessage("");
    if(!form.truth||!form.privacy){setStatus("error");setMessage("請確認會員資格治理聲明與個資使用同意。");return;}
    if(!form.expertise.length){setStatus("error");setMessage("請至少選擇一項主要專業領域。");return;}
    setStatus("sending");
    try{
      const response=await fetch("/api/gcsda-membership-submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,...attribution})});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||!result.ok)throw new Error("submit_failed");
      setStatus("sent");setMessage("入會申請已送出；送出後進入申請待審狀態，學會將依章程及會務程序進行資料核對與資格審查。");
    }catch{
      setStatus("error");setMessage("目前未完成送出，已填資料仍保留在本頁；請稍後再試，或使用 LINE 會務聯絡入口。");
    }
  };
  const expertiseOptions=["企業經營／策略","公司治理／法遵","法律","會計／財稅","ESG／永續","家族治理／企業接班","金融／資產治理","不動產／建築","科技／AI治理","學術／教育"] as const;
  const participationOptions=["會員大會與專題講座","企業治理與策略交流","家族治理與企業接班","ESG與永續治理","AI治理與數位轉型","出版／研究／專欄協作"] as const;
  const params=new URLSearchParams(loc.search);
  const attribution={
    source_channel:params.get("utm_source")==="line"?"line":"website",
    source_account:"gcsda",
    landing_route:loc.pathname,
    utm_source:(params.get("utm_source")||"").slice(0,80),
    utm_medium:(params.get("utm_medium")||"").slice(0,80),
    utm_campaign:(params.get("utm_campaign")||"").slice(0,120),
  };
  const summaryExpertise=[...form.expertise,...(form.other_expertise.trim()?`其他：${form.other_expertise.trim()}`:[])].join("、")||"—";

  return <div className="g4-page">
    <PageHead eyebrow="MEMBERSHIP" title="加入學會，是進入一個以策略、治理、法遵與永續為共同語言的專業共同體。" lead="這是正式的會員資格申請入口；申請人提供基本資料、專業背景與參與意向後，由學會依章程及會務程序進行資格審查。"/>
    <section className="g4-section g4-membership-entry">
      <div className="g4-wrap">
        <div className="g4-kicker">MEMBERSHIP GOVERNANCE ENTRY</div>
        <h2 className="g4-title">申請入會</h2>
        <p className="g4-lead">送出申請不代表立即取得會員資格；資格審查通過後，學會將另行通知後續會費、會員資料建檔及權利義務事項。</p>

        <div className="g4-membership-flow" aria-label="會員加入流程">
          {[
            ["01","提出申請","完成基本資料與參與意向。"],
            ["02","資料核對","秘書處確認聯絡與申請資訊。"],
            ["03","資格審查","依章程與學會治理程序辦理。"],
            ["04","會員生效","審核通知、會費及會員建檔完成後生效。"]
          ].map(([n,t,d])=><div className="g4-membership-flow-item" key={n}><b>{n}</b><strong>{t}</strong><span>{d}</span></div>)}
        </div>

        {deliveryAvailable===null?<div className="g4-note g4-membership-delivery" data-membership-delivery="checking"><h3>正在確認入會申請入口</h3><p>系統正在確認目前可使用的正式送件方式。</p></div>:deliveryAvailable===false?<div className="g4-note g4-membership-delivery" data-membership-delivery="fallback"><h3>入會申請｜LINE 會務受理</h3><p>目前入會申請由學會 LINE 會務入口統一受理。請先透過 LINE 提出申請與基本聯絡資訊；後續資料核對、資格審查、會費通知與會員建檔，仍依章程及正式會務程序辦理。</p><div className="g4-actions"><a className="primary" data-membership-line-primary href={LINE_URL} target="_blank" rel="noreferrer">進入 LINE 會務申請 ↗</a></div></div>:<form id="gcsda-membership-form" ref={formRef} className="g4-membership-form g4-membership-wizard" onSubmit={submit} aria-busy={status==="sending"} data-membership-delivery="online">
          <div className="g4-form-stepper" aria-label="入會申請步驟">
            {["基本資料","專業背景","參與申請","確認送出"].map((label,index)=>{
              const n=index+1; return <div className={`g4-form-step-indicator${step===n?" is-active":""}${step>n?" is-done":""}`} key={label}><em>{step>n?"✓":n}</em><span>{label}</span></div>;
            })}
          </div>

          <section className="g4-form-panel" data-form-step="1" hidden={step!==1}>
            <p className="g4-form-intro">先建立可被核對的基本聯絡資料；第一階段不蒐集身分證字號等高敏感資料。</p>
            <div className="g4-form-grid">
              <label><span>姓名</span><input required autoComplete="name" value={form.name} onChange={e=>update("name",e.target.value)}/></label>
              <label><span>聯絡電話</span><input required type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={e=>update("phone",e.target.value)}/></label>
              <label><span>電子郵件</span><input required type="email" autoComplete="email" value={form.email} onChange={e=>update("email",e.target.value)}/></label>
              <label><span>LINE 顯示名稱</span><input value={form.line_name} onChange={e=>update("line_name",e.target.value)} placeholder="方便秘書處辨識"/></label>
              <label className="is-wide"><span>所在縣市</span><input value={form.city} onChange={e=>update("city",e.target.value)} placeholder="例如：臺中市"/></label>
            </div>
            <div className="g4-form-nav is-end"><button type="button" onClick={()=>move(2)}>下一步：專業背景</button></div>
          </section>

          <section className="g4-form-panel" data-form-step="2" hidden={step!==2}>
            <p className="g4-form-intro">學會重視專業與治理參與；本頁用來理解申請人的實際背景，不作流量式名單蒐集。</p>
            <div className="g4-form-grid">
              <label><span>現職單位／機構</span><input required value={form.organization} onChange={e=>update("organization",e.target.value)}/></label>
              <label><span>職稱</span><input required value={form.job_title} onChange={e=>update("job_title",e.target.value)}/></label>
            </div>
            <fieldset className="g4-form-choice-block"><legend>主要專業領域</legend><div className="g4-choice-grid">{expertiseOptions.map(option=><label className="g4-choice" key={option}><input type="checkbox" checked={form.expertise.includes(option)} onChange={()=>toggleList("expertise",option)}/><span>{option}</span></label>)}</div><small>至少勾選一項。</small></fieldset>
            <div className="g4-form-grid">
              <label><span>其他專業領域</span><input value={form.other_expertise} onChange={e=>update("other_expertise",e.target.value)}/></label>
              <label><span>公開專業連結</span><input type="url" value={form.profile_url} onChange={e=>update("profile_url",e.target.value)} placeholder="公司官網、LinkedIn 或公開介紹頁"/></label>
            </div>
            <div className="g4-form-nav"><button className="is-secondary" type="button" onClick={()=>setStep(1)}>返回</button><button type="button" onClick={()=>move(3)}>下一步：參與申請</button></div>
          </section>

          <section className="g4-form-panel" data-form-step="3" hidden={step!==3}>
            <p className="g4-form-intro">請簡要說明為何希望加入，以及期待建立何種長期參與關係。</p>
            <div className="g4-form-grid">
              <label><span>申請來源</span><select required value={form.application_source} onChange={e=>update("application_source",e.target.value)}><option value="">請選擇</option><option>自主申請</option><option>現任會員推薦</option><option>學會邀請</option><option>活動／講座後申請</option></select></label>
              <label><span>推薦人／邀請人</span><input value={form.referrer} onChange={e=>update("referrer",e.target.value)} placeholder="如無可留白"/></label>
              <label className="is-wide"><span>申請加入學會的原因</span><textarea required minLength={50} maxLength={300} rows={5} value={form.motivation} onChange={e=>update("motivation",e.target.value)} placeholder="請以 50～300 字說明您的專業背景、加入動機或希望參與的治理議題。"/></label>
            </div>
            <fieldset className="g4-form-choice-block"><legend>希望參與的方向</legend><div className="g4-choice-grid">{participationOptions.map(option=><label className="g4-choice" key={option}><input type="checkbox" checked={form.participation_areas.includes(option)} onChange={()=>toggleList("participation_areas",option)}/><span>{option}</span></label>)}</div></fieldset>
            <label className="g4-form-textarea"><span>您可以帶入學會的專業價值</span><textarea rows={4} value={form.professional_value} onChange={e=>update("professional_value",e.target.value)} placeholder="例如：法律、財稅、企業經營、產業資源、研究、講座或治理實務經驗。"/></label>
            <div className="g4-form-nav"><button className="is-secondary" type="button" onClick={()=>setStep(2)}>返回</button><button type="button" onClick={()=>move(4)}>下一步：確認資料</button></div>
          </section>

          <section className="g4-form-panel" data-form-step="4" hidden={step!==4}>
            <p className="g4-form-intro">請確認以下資料；送出後進入「申請待審」狀態，不會直接顯示為正式會員。</p>
            <div className="g4-form-summary">
              <div><span>姓名</span><strong>{form.name||"—"}</strong></div>
              <div><span>電話</span><strong>{form.phone||"—"}</strong></div>
              <div><span>Email</span><strong>{form.email||"—"}</strong></div>
              <div><span>單位／職稱</span><strong>{form.organization||"—"}／{form.job_title||"—"}</strong></div>
              <div><span>專業領域</span><strong>{summaryExpertise}</strong></div>
              <div><span>加入方式</span><strong>{form.application_source||"—"}{form.referrer?`／${form.referrer}`:""}</strong></div>
              <div><span>申請動機</span><strong>{form.motivation||"—"}</strong></div>
            </div>
            <div className="g4-form-notice"><strong>會員資格治理聲明</strong><p>本表為會員資格申請，不是即時加入；申請人送出資料後，由學會進行資料核對與資格審查，審核通過後才進入會費與正式會員建檔程序。</p></div>
            <label className="g4-consent"><input type="checkbox" checked={form.truth} onChange={e=>update("truth",e.target.checked)}/><span>我確認以上資料真實，並理解送出本表不等於取得會員資格。</span></label>
            <label className="g4-consent"><input type="checkbox" checked={form.privacy} onChange={e=>update("privacy",e.target.checked)}/><span>我同意學會於會員資格審查、聯繫、會務管理與必要行政作業範圍內蒐集、處理及利用本表所提供的資料。</span></label>
            <p className="g4-privacy-mini">本頁不要求身分證字號、金融資料或其他非必要高敏感資料；如審核通過後依法或依章程需要補充資料，將由秘書處另行通知。</p>
            <input className="g4-honeypot" tabIndex={-1} aria-hidden="true" autoComplete="off" value={form["bot-field"]} onChange={e=>update("bot-field",e.target.value)}/>
            <div className="g4-form-nav"><button className="is-secondary" type="button" onClick={()=>setStep(3)}>返回修改</button><button type="submit" disabled={status==="sending"}>{status==="sending"?"正在送出…":"送出會員資格申請"}</button></div>
          </section>

          {message&&<p className={status==="error"?"g4-form-error":"g4-form-status"} role="status">{message}</p>}
        </form>}

      </div>
    </section>

    <section id="membership-rules" className="g4-section soft"><div className="g4-wrap"><div className="g4-kicker">MEMBERSHIP FRAMEWORK</div><h2 className="g4-title">會員制度</h2><div className="g4-grid">{[["個人會員","年滿二十五歲、贊同宗旨，依章程完成申請與審查。","入會費 NT$2,000｜常年會費 NT$2,000"],["榮譽會員","由學會依章程與正式程序邀請之公私立機構、團體或個人。","資格與權利義務以章程為準"],["贊助會員","贊同宗旨且對學會無償捐贈之個人、機構或團體。","資格與權利義務以章程為準"]].map((x,i)=><div className="g4-card" key={x[0]}><span>0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p><p style={{color:"#835c2e"}}>{x[2]}</p></div>)}</div></div></section>
  </div>;
}

function Events(){
  return <div className="g4-page">
    <PageHead eyebrow="ASSEMBLY & PROGRAMS" title="活動不是一次性聚會，而是學會制度運作與知識累積的正式紀錄。" lead="依日期公開學會籌組、章程通過、會員大會及理監事會議紀錄。行政程序與正式會議分別標示，不將尚未提供的公文或議事紀錄寫成已公開文件。"/>
    <section className="g4-section" aria-labelledby="gcsda-events-title">
      <div className="g4-wrap">
        <div className="g4-kicker">INSTITUTIONAL HISTORY · ASSEMBLY ARCHIVE</div>
        <h2 className="g4-title" id="gcsda-events-title">學會籌組、成立與歷次會議紀錄</h2>
        <p className="gcsda-record-lead">以下依民國紀年，逐筆登載中華企業策略永續發展學會的籌組程序、章程通過紀錄、會員大會及理監事會議。相同日期的不同會議各自列示。</p>
        <div className="gcsda-record-list">
          {gcsdaHistoricalEvents.map(record=><article className="g4-event" id={record.id} key={record.id}>
            <time dateTime={record.iso}>{record.date}</time>
            <div><h3>{record.title}</h3>{record.detail?<p>{record.detail}</p>:null}</div>
            <span className="g4-badge">{record.category}</span>
          </article>)}
        </div>
        <div className="g4-note">
          <h3>章程通過與公開資料</h3>
          <p>本會章程經114年07月01日第一屆第一次會員大會通過，六章三十八條全文已於「章程與公告」專頁公開。准予籌組以准籌公文為準；尚未提供之原始公文、正式議事紀錄或照片，不以網站說明替代。</p>
          <div className="gcsda-record-actions"><Link to="/charter">閱讀中華企業策略永續發展學會章程全文</Link></div>
        </div>
      </div>
    </section>
  </div>;
}

function Knowledge(){return <div className="g4-page"><PageHead eyebrow="KNOWLEDGE & RESEARCH" title="讓活動與交流沉澱為可以再次學習、引用與傳承的治理知識。" lead="本頁作為學會知識資產入口，依可公開資料整理企業策略、公司治理、法遵、風險控管與永續相關之研究、講座與治理內容。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-grid">{[["01","企業策略","聚焦企業方向、資源配置、決策結構與策略實務。"],["02","治理與法遵","聚焦公司治理、權責、風險控管、法遵精神與制度運作。"],["03","永續與跨域","聚焦企業永續、跨專業交流及可被組織承接的長期治理知識。"]].map(x=><div className="g4-card" key={x[0]}><span>{x[0]}</span><h2>{x[1]}</h2><p>{x[2]}</p></div>)}</div><div className="g4-note"><h2>正式知識典藏</h2><p>《2026 永續家族治理實務實錄》為目前可直接核對之公開治理出版資料，由 STT Intelligence／STT Press 與 GCSDA 脈絡共同呈現。</p><div className="g4-actions"><a href="https://heyzine.com/flip-book/cc95743e15.html" target="_blank" rel="noreferrer">線上翻閱《2026 永續家族治理實務實錄》 ↗</a></div></div><div className="g4-note"><h2>知識紀錄原則</h2><p>研究、出版與可公開文件均以已完成且可核對之資料為準，不以虛構篇數、合作機構、研究計畫或影響力數字替代實際成果。</p></div></div></section></div>}

function Charter(){
  return <div className="g4-page">
    <PageHead eyebrow="CHARTER & NOTICE" title="章程不是網站附件，而是學會權力來源、會員權利義務與制度運作的正式依據。" lead="本頁完整刊載中華企業策略永續發展學會章程第一章至第六章、第一條至第三十八條，保留本次提供之正式文字及民國紀年。"/>
    <section className="g4-section" aria-labelledby="gcsda-charter-title">
      <div className="g4-wrap">
        <div className="g4-kicker">FULL INSTITUTIONAL CHARTER</div>
        <h2 className="g4-title" id="gcsda-charter-title">中華企業策略永續發展學會章程</h2>
        <p className="gcsda-charter-version">本章程經本會114年07月01日第一屆第一次會員大會通過。以下依章次逐條完整刊登；條文原有用字、標點及數字記法均予保留。</p>
        <nav className="gcsda-charter-toc" aria-label="章程章節索引">
          {gcsdaCharterChapters.map(chapter=><a href={"#"+chapter.id} key={chapter.id}>{chapter.heading}</a>)}
        </nav>
        <div className="gcsda-charter-text">
          {gcsdaCharterChapters.map(chapter=><section className="gcsda-charter-chapter" id={chapter.id} key={chapter.id} aria-labelledby={chapter.id+"-heading"}>
            <h3 id={chapter.id+"-heading"}>{chapter.heading}</h3>
            <div>{chapter.articles.map((article,index)=><p className="gcsda-charter-article" key={chapter.id+"-"+index}>{article}</p>)}</div>
          </section>)}
        </div>
      </div>
    </section>
    <section className="g4-section soft" aria-labelledby="gcsda-charter-additional">
      <div className="g4-wrap">
        <h2 className="g4-title" id="gcsda-charter-additional">章程摘要與正式資訊</h2>
        <div className="g4-list">{charterHighlights.map(([label,description])=><div className="g4-row" key={label}><b>{label}</b><div>{description}</div></div>)}</div>
        <div className="g4-note"><h3>組織法定立案</h3><p>內政部 114/8 台內團字第 1140030747 號。</p></div>
        <div className="g4-note"><h3>公告與正式文件</h3><p>本頁章程全文依本次提供版本刊載。會議紀錄、公文及其他公告文件，僅在取得適合公開的正式版本後另行發布；網站說明文字不取代正式法定文件。</p>
          <div className="gcsda-record-actions"><Link to="/events">查閱學會籌組與歷次會議紀錄</Link></div>
        </div>
      </div>
    </section>
  </div>;
}

function Privacy(){return <div className="g4-page"><PageHead eyebrow="PRIVACY" title="隱私與資料使用" lead="本頁說明學會網站的聯絡入口與資料提供方式。入會、會務與活動事項由 GCSDA 自身的會務程序處理，不因網站互相連結而成為 STT 的治理委任。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-list"><div className="g4-row"><b>入會與會務聯絡</b><div>會員頁會先確認線上送件通道是否可用；可用時，申請資料由網站後端透過受委託之電子郵件／表單傳送服務轉送至學會指定的會務收件管道，用於資格審查與後續聯絡；送件通道無法使用時，網站停止顯示表單並改提供 LINE 會務聯絡入口。本頁不提供檔案上傳。<div className="g4-actions"><a href={LINE_URL} target="_blank" rel="noreferrer">入會與會務聯絡 ↗</a></div></div></div><div className="g4-row"><b>資料提供範圍</b><div>初次聯絡請先說明會務事項與必要聯絡資訊，避免主動傳送身分證件、金融帳戶、醫療資料或其他不必要的敏感內容。正式入會所需資料與程序，請依學會提供的正式說明辦理。</div></div><div className="g4-row"><b>外部服務與機構界線</b><div>進入 LINE 或其他外部網站後，相關服務由各自平台提供。GCSDA 與 STT Governance 是不同機構主體；學會入會不等於 STT 治理委任。</div></div></div></div></section></div>}


function NotFound(){return <div className="g4-page"><PageHead eyebrow="404" title="找不到這個頁面。" lead="這個網址不在中華企業策略永續發展學會目前公開的正式網站路由中。"/><section className="g4-section"><div className="g4-wrap"><div className="g4-actions"><Link className="primary" to="/">回到學會首頁</Link></div></div></section></div>}

function AppRoutes(){return <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/founder-chairman" element={<FounderChairman/>}/>
  <Route path="/governance" element={<Governance/>}/>
  <Route path="/council" element={<Council/>}/>
  <Route path="/membership" element={<Membership/>}/>
  <Route path="/events" element={<Events/>}/>
  <Route path="/knowledge" element={<Knowledge/>}/>
  <Route path="/charter" element={<Charter/>}/>
  <Route path="/privacy" element={<Privacy/>}/>
  <Route path="/navigator" element={<GCSDAInstitutionalNavigator lineUrl={LINE_URL}/>}/>
  <Route path="/en/navigator" element={<GCSDAInstitutionalNavigator lineUrl={LINE_URL}/>}/>
  <Route path="/en" element={<GCSDAEnglishHome lineUrl={LINE_URL}/>}/>
  <Route path="/en/" element={<GCSDAEnglishHome lineUrl={LINE_URL}/>}/>
  <Route path="/en/about" element={<GCSDAEnglishAbout/>}/>
  <Route path="/en/founder-chairman" element={<GCSDAEnglishFounderChairman/>}/>
  <Route path="/en/governance" element={<GCSDAEnglishGovernance/>}/>
  <Route path="/en/council" element={<GCSDAEnglishCouncil/>}/>
  <Route path="/en/membership" element={<GCSDAEnglishMembership lineUrl={LINE_URL}/>}/>
  <Route path="/en/events" element={<GCSDAEnglishEvents/>}/>
  <Route path="/en/knowledge" element={<GCSDAEnglishKnowledge/>}/>
  <Route path="/en/charter" element={<GCSDAEnglishCharter/>}/>
  <Route path="*" element={<NotFound/>}/>
</Routes>}

function GCSDAFrame(){
  const {pathname}=useLocation();
  const isEnglish=pathname==="/en"||pathname.startsWith("/en/");
  return <>
    <Styles/>
    {isEnglish
      ? <GCSDAEnglishShell logoSrc={GCSDA_HEADER_LOGO_DATA} lineUrl={LINE_URL} sttUrl={STT_URL}><AppRoutes/></GCSDAEnglishShell>
      : <Shell><AppRoutes/></Shell>}
  </>;
}

export default function GCSDAStandaloneV3(){return <BrowserRouter><GCSDAFrame/></BrowserRouter>}

/* 2026-09-24 owner correction: keep the approved image as one continuous canvas. */
