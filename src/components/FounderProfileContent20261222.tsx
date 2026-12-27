import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import FACTS from "../data/founderProfileFacts20261222.json";
import MASTER from "../data/founderProfileMaster20261222.json";
import AUTHOR_PROFILE from "../data/authorProfile.json";
import "../styles/founder-profile-20261222.css";

const section = (prefix: string) => MASTER.sections.find(item => item.heading.startsWith(prefix))!;
const prose = (prefix: string) => section(prefix).lines.filter(line => !/^[▎▮]/.test(line));

function SourceText({ text }: { text: string }) {
  text = text.replace("莊鈞翔博士 CHUANG CHUN HSIANG Ph.D.（ERIC CHUANG）", "莊鈞翔博士（ERIC CHUANG）");
  text = text.replace("LinkedIn｜國際專業識別與商務交流", "LinkedIn STT Governance NEWS｜策略智庫電子報");
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+)\)/g;
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index!;
    parts.push(text.slice(cursor, start));
    const href = match[2];
    const label = href === "https://www.linkedin.com/in/stt-governance/" ? "LinkedIn STT Governance NEWS｜策略智庫電子報" : match[1];
    parts.push(href.startsWith("https://stt-003.vercel.app")
      ? <Link key={start} to={href.slice("https://stt-003.vercel.app".length) || "/"}>{label}</Link>
      : <a key={start} href={href} {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{label}</a>);
    cursor = start + match[0].length;
  }
  parts.push(text.slice(cursor));
  return <>{parts}</>;
}

function Lines({ lines }: { lines: string[] }) {
  return <>{lines.map((line, index) => /^[▎▮]/.test(line)
    ? <h3 className="stt-profile-source-heading" key={index}><SourceText text={line.replace(/^[▎▮]\s*/, "")} /></h3>
    : <p key={index}><SourceText text={line} /></p>)}</>;
}

function ProfileSection({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return <section id={id} className="stt-inst-section stt-profile-section"><div className="stt-inst-shell">
    {kicker && <p className="stt-inst-kicker">{kicker}</p>}
    <h2>{title}</h2><div className="stt-inst-body">{children}</div>
  </div></section>;
}

const groupSource = {
  enterprise: "Enterprise AI Governance & Human-Agent Collaboration",
  technical: "Claude Technical Practice",
  fluency: "AI Fluency, Education & Research",
  agents: "Agentic AI, Model Context Protocol & Workflow"
} as const;

export default function FounderProfileContent20261222() {
  const about = prose("About ERIC");
  const identity = section("CHUANG CHUN HSIANG").lines;
  const identityDescription = identity.find(line => line.startsWith("一位"))!;
  const quote = identity.find(line => line.startsWith("「"))!;
  const qualificationIntro = prose("Professional Qualifications & Training");
  const qualificationSummary = [
    "截至 2026 年 12 月 22 日，莊鈞翔博士已完成 32 門 Anthropic／Claude Academy 人工智慧專業課程與研修，其中 29 項取得官方課程完成證明（Course Completion Badges），另 3 項為已完成之專題研修。",
    "另具 Google for Education｜Gemini Certified Educator 教育應用資格，以及四項永續、減碳與法遵管理資格，合計 37 項專業資格與研修。"
  ];
  const qualificationContext = qualificationIntro
    .filter(line => !line.startsWith("截至") && !line.startsWith("另具"))
    .map(line => line.replaceAll("課程完成認證", "課程完成證明"));
  const digitalGovernanceContext = section("Anthropic & Google AI").lines.map(line => {
    if (line.startsWith("截至")) return "截至 2026 年 12 月 22 日，莊博士已完成 32 門 Anthropic／Claude Academy 人工智慧專業課程與研修，包括 29 項課程完成證明與 3 項已完成之專題研修，並取得 Google for Education｜Gemini Certified Educator 教育應用資格。";
    if (line.startsWith("相關課程完成認證")) return "相關課程完成證明係依各課程規定的測驗及完成條件取得；專題研修則依各該課程要求完成，兩者共同反映其人工智慧專業學習與持續進修成果。";
    return line;
  });
  const pillarLines = section("Four Pillars of Governance").lines;
  const finalPillarDescription = pillarLines.slice(pillarLines.findIndex(line => line.startsWith("法律、策略、商業與管理並非")));
  return <div className="stt-founder-profile-content" data-profile-content-version={FACTS.version}>
    <nav className="stt-profile-navigation" aria-label="莊博士介紹章節">
      <a href="#profile-overview">人物介紹</a><a href="#profile-positions">現任職務</a>
      <a href="#profile-expertise">治理專業</a><a href="#profile-publications">研究與出版</a>
      <a href="#profile-training">資格與研修</a><a href="#profile-engagement">交流與委任</a>
    </nav>

    <ProfileSection id="profile-overview" title={FACTS.identity.professionalTitleZh} kicker="ABOUT ERIC">
      <p className="stt-profile-professional-title" lang="en">{FACTS.identity.professionalTitleEn}</p>
      <p>{identityDescription}</p>
      <Lines lines={about.slice(0, 2)} />
      <blockquote className="stt-profile-quote"><p>{quote}</p></blockquote>
      <details className="stt-profile-reading"><summary>完整介紹與治理主張</summary><Lines lines={about.slice(2)} /></details>
    </ProfileSection>

    <ProfileSection id="profile-positions" title="現任職務" kicker="CURRENT POSITIONS">
      <div className="stt-eric-position-list">{FACTS.positions.map(position =>
        <div className="stt-eric-position-row" key={position.id}><b>{position.titleZh}</b><div>{position.organizationZh}</div></div>
      )}</div>
      <p className="stt-eric-position-note">各項職務分屬不同機構，列示不代表共同所有或從屬關係；M 傳媒為外部第三方媒體。</p>
    </ProfileSection>

    <ProfileSection id="profile-expertise" title="核心專業領域" kicker="PROFESSIONAL EXPERTISE">
      <div className="stt-profile-expertise-grid">{FACTS.expertise.map(area => <article key={area.en}>
        <h3>{area.zh}</h3><p lang="en">{area.en}</p>
      </article>)}</div>
      <Lines lines={prose("Professional Expertise")} />
      <h3 className="stt-profile-subheading">法律・策略・商業・管理</h3>
      <p className="stt-profile-professional-title" lang="en">LAW · STRATEGY · BUSINESS · MANAGEMENT</p>
      <div className="stt-profile-pillar-grid">{FACTS.pillars.map(pillar => <article key={pillar.id}>
        <p className="stt-inst-kicker" lang="en">{pillar.nameEn}</p><h3>{pillar.titleZh}</h3><Lines lines={pillar.paragraphs} />
      </article>)}</div>
      <Lines lines={finalPillarDescription} />
    </ProfileSection>

    <ProfileSection id="profile-publications" title="研究與出版" kicker="RESEARCH & PUBLICATIONS">
      <p>莊博士的研究與出版主軸，長期圍繞企業接班、家族價值、公司治理、法遵導入、專業服務永續、AI Governance，以及「內在法遵」所延伸的人類判斷與決策主權。</p>
      <p id="profile-orcid" style={{ scrollMarginTop: "8rem" }}>
        <strong>ORCID｜研究者識別與著作紀錄</strong><br />
        <a href="https://orcid.org/0009-0005-0147-8545" target="_blank" rel="me noopener noreferrer" aria-label="開啟莊鈞翔博士的 ORCID 公開研究紀錄（另開分頁）" style={{ display: "inline-block", padding: "0.5rem 0", overflowWrap: "anywhere" }}>https://orcid.org/0009-0005-0147-8545<span aria-hidden="true"> ↗</span></a>
      </p>
      <div className="stt-eric-publication-list">{AUTHOR_PROFILE.publications.map(title => <div className="stt-eric-publication-row" key={title}><b>PUBLICATION</b><div>{title}</div></div>)}</div>
      <Link to="/insights">進入研究與出版 →</Link>
      <p><Link to="/columns/legal">閱讀莊博士法律專欄 →</Link></p>
    </ProfileSection>

    <ProfileSection id="profile-training" title="專業資格與研修" kicker="PROFESSIONAL QUALIFICATIONS & TRAINING">
      <p className="stt-profile-updated">資料更新：2026 年 12 月 22 日</p>
      <div className="stt-profile-training-summary"><Lines lines={qualificationSummary} /></div>
      <p>課程完成證明記錄課程層級的修習成果；上述三項專題研修依課程安排不設測驗。課程研修、教育應用資格與管理資格，均依各自性質分項呈現。</p>
      <details className="stt-profile-reading"><summary>研修與治理實務的連結</summary>
        <Lines lines={qualificationContext} /><Lines lines={digitalGovernanceContext} />
      </details>
      <div className="stt-profile-training-groups">{FACTS.trainingGroups.map(group => <details key={group.id} className="stt-profile-course-group">
        <summary><span>{group.titleZh}</span><span className="stt-profile-course-count">{group.courses.length} 項</span></summary>
        <ol className="stt-profile-course-list">{group.courses.map(course => <li key={course.id}>
          <div><strong lang={course.titleEn ? "en" : "zh-Hant"}>{course.titleEn || course.titleZh}</strong>
            {course.titleEn && course.titleZh && <p>{course.titleZh}</p>}
          </div><span className="stt-profile-course-status">{course.completion === "completion-badge" ? "課程完成證明" : "專題研修｜已完成"}</span>
        </li>)}</ol>
        <Lines lines={prose(groupSource[group.id as keyof typeof groupSource])} />
      </details>)}</div>
      <h3 className="stt-profile-subheading">Google 教育應用資格</h3>
      <p lang="en">{FACTS.google.title}</p><p>{FACTS.google.descriptionZh}</p>
      <h3 className="stt-profile-subheading">永續、減碳與法遵管理資格</h3>
      <ul className="stt-profile-management-list">{FACTS.managementQualifications.map(item => <li key={item}>{item}</li>)}</ul>
      <details className="stt-profile-reading"><summary>永續管理與企業治理的連結</summary><Lines lines={prose("ESG Management Qualification Certification")} /></details>
    </ProfileSection>

    <ProfileSection id="profile-knowledge" title="治理思想、出版與專業交流" kicker="GOVERNANCE & PROFESSIONAL PRESENCE">
      <p>策略智庫智慧治理｜治理為本・管理為終</p>
      <p>以治理理解企業，以制度承接決策，以技術延伸治理能力。</p>
      {[
        ["STT Governance 策略智庫生態系", "STT Governance 策略智庫生態系"],
        ["Corporate Identity & Governance Philosophy", "企業識別與治理理念"],
        ["STT Governance NEWS 策略智庫電子報", "STT Governance NEWS 策略智庫電子報"],
        ["Professional Presence & Publications", "專業交流與數位出版"]
      ].map(([prefix, title]) => <details className="stt-profile-reading" key={prefix}><summary>{title}</summary><Lines lines={section(prefix).lines} /></details>)}
      <Link to="/about">認識 STT Governance →</Link>
    </ProfileSection>

    <ProfileSection id="profile-engagement" title="治理委任、合作與演講邀約" kicker="ENGAGEMENTS & INVITATIONS">
      <Lines lines={section("Engagements & Invitations").lines.slice(0, 2)} />
      <details className="stt-profile-reading"><summary>合作方向與邀約說明</summary><Lines lines={section("Engagements & Invitations").lines.slice(2)} /></details>
      <div className="stt-profile-actions"><Link className="stt-profile-primary-link" to="/start">開始治理判讀 →</Link><Link to="/institutions">機構合作 →</Link></div>
      <address className="stt-profile-contact">
        <a href="mailto:pc5888@gmail.com">莊博士專屬信箱｜pc5888@gmail.com</a>
        <a href="https://line.me/R/ti/p/%40783xkknh" target="_blank" rel="noopener noreferrer">STT LINE 官方帳號 ↗</a>
      </address>
    </ProfileSection>
  </div>;
}
