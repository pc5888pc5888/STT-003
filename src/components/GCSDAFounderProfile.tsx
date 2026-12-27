import facts from "../data/founderProfileFacts20261222.json";
import "../styles/gcsda-founder-profile-20261222.css";

type ProfileLocale = "zh" | "en";

const positionEnglish: Record<string, string> = {
  stt: "Founder & Chief Executive Officer, STT Governance",
  gcsda: "Founding Chairman, GCSDA",
  taiwanhouse: "Chief Sustainability Officer, Taiwan House Cultural Development Association",
  mediareview: "Chair, Digital Media Compliance and Review Committee",
  fcu: "Adjunct Assistant Professor, College of Business, Feng Chia University",
  mmedia: "Contributing Commentator, Legal Strategy Column, M Media",
};

const managementEnglish = [
  "Sustainable Development Carbon Management (SDCMM), Level A",
  "ESG Real Estate Net-Zero Management (RENZM), Level A",
  "Carbon Reduction Professional",
  "Cross-Strait Labor Relations and Legal Affairs Management, Level A",
];

export function FounderProfessionalIntroduction({ locale }: { locale: ProfileLocale }) {
  const english = locale === "en";
  return <section className="g4-section g4-founder-section g4-founder-professional-intro" aria-labelledby="founder-professional-title">
    <div className="g4-wrap g4-founder-split">
      <header className="g4-founder-sectionhead">
        <div className="g4-kicker">PROFESSIONAL PROFILE</div>
        <h2 className="g4-title" id="founder-professional-title">{english ? facts.identity.professionalTitleEn : facts.identity.professionalTitleZh}</h2>
        {!english && <p className="g4-founder-professional-subtitle" lang="en">{facts.identity.professionalTitleEn}</p>}
        <p className="g4-founder-perspectives" lang="en">LAW · STRATEGY<br />BUSINESS · MANAGEMENT</p>
        <span className="g4-founder-rule" aria-hidden="true" />
      </header>
      <div className="g4-founder-prose">
        {english ? <>
          <p className="g4-lead">Dr. Chuang brings law, strategy, business and management into a shared approach to corporate governance, family succession, organizational responsibility and long-term trust. His work connects strategic decision assessment with the design of governance, risk and compliance structures.</p>
          <p className="g4-lead">Within GCSDA, this perspective supports a continuing dialogue among enterprise practice, academic research and professional disciplines. Sustainability, carbon management and AI literacy form part of that exchange. AI assists research, information organization and workflow collaboration; substantive judgment and final decisions remain with people who hold the relevant authority and responsibility.</p>
          <p className="g4-lead">The association provides an institutional setting for knowledge to accumulate through research, education and industry–academia exchange. Its founding chairman contributes direction within the association's formal governance. GCSDA and STT Governance retain independent identities, brands and responsibilities.</p>
        </> : <>
          <p className="g4-lead">莊鈞翔博士以法律、策略、商業與管理的整合視角，關注企業治理、家族傳承、組織責任與長期信任，並將重大決策判讀與治理、風險及法遵的制度設計相互連結。</p>
          <p className="g4-lead">在學會脈絡中，他致力於讓企業實務、學術研究與跨域專業形成持續對話的共同體，將策略判讀、制度設計、永續與減碳管理，以及人工智慧素養帶入研究與交流。人工智慧協助研究、資料整理與流程協作，重大判讀與最終決策仍由具備權限與責任的人承擔。</p>
          <p className="g4-lead">學會重視知識累積、研究傳承與產學研交流，透過清楚的制度與責任分工，連結企業、專業與學術。創會理事長提出願景與方向，學會治理依正式制度運作；GCSDA 與 STT Governance 維持獨立的機構身分、品牌與責任邊界。</p>
        </>}
        <p id="founder-orcid" className="g4-lead" style={{ scrollMarginTop: "8rem" }}>
          <strong>{english ? "ORCID | Researcher identifier and publication record" : "ORCID｜研究者識別與著作紀錄"}</strong><br />
          <a href="https://orcid.org/0009-0005-0147-8545" target="_blank" rel="me noopener noreferrer" aria-label={english ? "Open Dr. Chuang's public ORCID record (new tab)" : "開啟莊鈞翔博士的 ORCID 公開研究紀錄（另開分頁）"} style={{ display: "inline-block", padding: "0.5rem 0", overflowWrap: "anywhere", textDecoration: "underline", textUnderlineOffset: "0.2em" }}>https://orcid.org/0009-0005-0147-8545<span aria-hidden="true"> ↗</span></a>
        </p>
      </div>
    </div>
  </section>;
}

export function FounderCurrentPositions({ locale }: { locale: ProfileLocale }) {
  const english = locale === "en";
  return <section className="g4-section soft g4-founder-section g4-founder-section--record" aria-labelledby="founder-positions-title">
    <div className="g4-wrap g4-founder-record">
      <header className="g4-founder-record__head">
        <div className="g4-kicker">CURRENT POSITIONS</div>
        <h2 className="g4-title" id="founder-positions-title">{english ? "Current positions" : "現任職務"}</h2>
        <p className="g4-founder-record-date">{english ? "Profile updated " : "資料更新："}<time dateTime={facts.version}>{english ? "22 December 2026" : "2026 年 12 月 22 日"}</time></p>
      </header>
      <div>
        <ol className="g4-founder-record-list g4-founder-semantic-list">
          {facts.positions.map((position, index) => <li className="g4-founder-record-row" key={position.id}>
            <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
            <div>{english ? positionEnglish[position.id] : position.labelZh}
              {english && <span className="g4-founder-original-label" lang="zh-Hant">{position.labelZh}</span>}
            </div>
          </li>)}
        </ol>
        <p className="g4-lead g4-founder-record-note">{english
          ? "These positions belong to their respective organizations or legal entities. Listing a position does not mean that Dr. Chuang founded the organization or that it is owned by GCSDA or STT Governance. M Media is an external third-party media organization. English labels explain the Chinese names and titles retained above."
          : "上述職務分屬各自機構或法人，列示僅表示莊鈞翔博士之現任職務，不代表各機構均由莊博士創設、亦不代表均屬 GCSDA 或 STT Governance 所有；Ｍ傳媒為外部第三方媒體。"}</p>
      </div>
    </div>
  </section>;
}

export function FounderTrainingRecord({ locale }: { locale: ProfileLocale }) {
  const english = locale === "en";
  return <div className="g4-founder-learning-record">
    <p className="g4-founder-learning-total">{english
      ? <>As of <time dateTime={facts.version}>22 December 2026</time>, Dr. Chuang has completed {facts.totals.anthropic} professional AI courses and studies through Anthropic / Claude Academy, including {facts.totals.badges} official course completion records (Course Completion Badges) and {facts.totals.noAssessment} completed thematic studies. He also holds the {facts.google.title} education application qualification and four qualifications in sustainability, carbon reduction and compliance management, bringing the total to {facts.totals.all} professional qualifications and learning items.</>
      : <>截至 <time dateTime={facts.version}>2026 年 12 月 22 日</time>，莊鈞翔博士已完成 {facts.totals.anthropic} 門 Anthropic／Claude Academy 人工智慧專業課程與研修，其中 {facts.totals.badges} 項取得官方課程完成證明（Course Completion Badges），另 {facts.totals.noAssessment} 項為已完成之專題研修。另具 {facts.google.title} 教育應用資格，以及四項永續、減碳與法遵管理資格，合計 {facts.totals.all} 項專業資格與研修。</>}</p>
    <div className="g4-founder-qualification-summary" aria-label={english ? "Qualifications and professional learning, by category" : "專業資格與研修分類摘要"}>
      <article>
        <p className="g4-founder-stat"><strong>{facts.totals.anthropic}</strong><span>{english ? "Professional AI courses and studies" : "人工智慧專業課程與研修"}</span></p>
        <p>{english ? <>{facts.totals.badges} course completion records · {facts.totals.noAssessment} thematic studies</> : <>{facts.totals.badges} 項課程完成證明・{facts.totals.noAssessment} 項專題研修</>}</p>
      </article>
      <article>
        <p className="g4-founder-stat"><strong>{facts.totals.google}</strong><span>{english ? "Education application qualification" : "教育應用資格"}</span></p>
        <p lang="en">{facts.google.title}</p>
        <p>{english ? "Gemini education application qualification" : facts.google.descriptionZh}</p>
      </article>
      <article>
        <p className="g4-founder-stat"><strong>{facts.totals.management}</strong><span>{english ? "Management qualifications" : "專業管理資格"}</span></p>
        <p>{english ? "Sustainability, carbon reduction and compliance management" : "永續、減碳與法遵管理"}</p>
      </article>
    </div>

    <div className="g4-founder-learning-heading">
      <div>
        <h3>{english ? "Complete course record" : "完整課程研修紀錄"}</h3>
        <p lang="en">Anthropic · Claude Academy</p>
      </div>
      <p>{english ? "Expand each category to read all course titles and completion types." : "展開各分類，查看完整課程名稱與完成狀態。"}</p>
    </div>

    <div className="g4-founder-course-groups">
      {facts.trainingGroups.map((group, index) => {
        const badges = group.courses.filter(course => course.completion === "completion-badge").length;
        const noAssessment = group.courses.length - badges;
        return <details className="g4-founder-course-group" key={group.id} open={index === 0}>
          <summary>
            <span className="g4-founder-course-group__title">{english ? group.titleEn : group.titleZh}</span>
            <span className="g4-founder-course-group__count">{group.courses.length} {english ? "courses" : "項課程"}</span>
          </summary>
          <div className="g4-founder-course-group__body">
            <p className="g4-founder-course-group__status">{english
              ? `${badges} course completion records${noAssessment ? ` · ${noAssessment} thematic ${noAssessment === 1 ? "study" : "studies"}` : ""}`
              : `${badges} 項課程完成證明${noAssessment ? `・${noAssessment} 項專題研修` : ""}`}</p>
            <ol className="g4-founder-course-list">
              {group.courses.map(course => <li key={course.id}>
                <div>
                  <span className="g4-founder-course-name" lang={course.titleEn ? "en" : "zh-Hant"}>{course.titleEn ?? course.titleZh}</span>
                  {course.titleEn && course.titleZh && <span className="g4-founder-course-translation" lang="zh-Hant">{course.titleZh}</span>}
                  {!course.titleEn && english && <span className="g4-founder-course-translation">Original Chinese course title</span>}
                </div>
                <span className="g4-founder-course-status">{course.completion === "completion-badge"
                  ? english ? "Course completion record" : "課程完成證明"
                  : english ? "Thematic study | Completed" : "專題研修｜已完成"}</span>
              </li>)}
            </ol>
          </div>
        </details>;
      })}
    </div>

    <div className="g4-founder-management-record">
      <h3>{english ? "Professional management qualifications" : "專業管理資格"}</h3>
      <ol className="g4-founder-management-list">
        {facts.managementQualifications.map((qualification, index) => <li key={qualification}>
          {english && <span className="g4-founder-management-title">{managementEnglish[index]}</span>}
          <span lang="zh-Hant">{qualification}</span>
          {english && index === 3 && <p className="g4-founder-course-translation">The associated Cross-Strait Labor Relations and Legal Affairs Management training course was reviewed and certified by TÜV Rheinland.</p>}
        </li>)}
      </ol>
    </div>
    <p className="g4-founder-learning-source">{english
      ? <>Course completion records document learning achievements at the course level. The three thematic studies do not include quizzes under their course arrangements. Course learning, education application qualifications and management qualifications are presented separately according to their respective nature.</>
      : <>課程完成證明記錄課程層級的修習成果；上述三項專題研修依課程安排不設測驗。課程研修、教育應用資格與管理資格，均依各自性質分項呈現。</>}</p>
  </div>;
}

const englishDomains = [
  ["Enterprise governance & major decisions", "Authority, responsibility, risk and institutional arrangements in consequential enterprise decisions."],
  ["Corporate governance & compliance", "How governance structures and internal compliance become part of organizational decision-making."],
  ["Family governance & business succession", "Family values, succession arrangements and the long-term order of governance across generations."],
  ["Strategy & operational governance", "Enterprise strategy, operational risk and organizational responsibility within a shared governance context."],
  ["Sustainability & carbon governance", "Connections between ESG, carbon management and long-term enterprise governance capacity."],
  ["AI & digital governance", "AI capabilities and limitations, human–AI responsibility and the boundaries of enterprise digital governance."],
] as const;

export function FounderEnglishGovernanceDomains() {
  return <section className="g4-section g4-founder-section g4-founder-section--thesis">
    <div className="g4-wrap">
      <div className="g4-founder-thesis-head">
        <div><div className="g4-kicker">PROFESSIONAL & RESEARCH CONTEXT</div><h2 className="g4-title">Governance, strategy and sustainability across six connected fields</h2></div>
        <p className="g4-lead g4-founder-english-thesis">Dr. Chuang's practice brings together different disciplines so that consequential decisions can be understood, implemented and traced to the people and institutions responsible for their effects.</p>
      </div>
      <div className="g4-founder-domain-matrix" aria-label="Six governance fields">
        {englishDomains.map(([title, description], index) => <article className="g4-founder-domain" key={title}>
          <div className="g4-founder-domain__meta"><span>{String(index + 1).padStart(2, "0")}</span><i aria-hidden="true" /></div>
          <h3>{title}</h3><p>{description}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

const englishPublications = [
  ["內在法遵 Internal Compliance｜為你的內心，打造一座不可侵犯的至聖所", "Internal Compliance — Building an inviolable inner sanctuary"],
  ["內在法遵 AI Governance｜為你的未來，建立人機共治的憲制秩序", "Internal Compliance: AI Governance — A constitutional order for human–AI governance"],
  ["內在法遵 Family Governance ｜為你的家族，留下比財富更能穿越世代的秩序", "Internal Compliance: Family Governance — An order that endures across generations"],
  ["2026 永續家族治理實務錄", "2026 Practice Record of Sustainable Family Governance"],
  ["臺灣企業接班人的佈局規劃與傳承家族價值", "Strategic Planning for Taiwan's Business Successors and the Transmission of Family Values"],
] as const;

export function FounderEnglishPublications() {
  return <section className="g4-section g4-founder-section g4-founder-section--publications">
    <div className="g4-wrap g4-founder-record">
      <header className="g4-founder-record__head">
        <div className="g4-kicker">SELECTED PUBLICATIONS</div>
        <h2 className="g4-title">Selected research and publications</h2>
        <p className="g4-founder-record-date">Original titles are retained. English descriptions are provided for reference.</p>
      </header>
      <ol className="g4-founder-record-list g4-founder-semantic-list">
        {englishPublications.map(([title, translation], index) => <li className="g4-founder-record-row" key={title}>
          <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
          <div><span>{translation}</span><span className="g4-founder-original-label" lang="zh-Hant">{title}</span></div>
        </li>)}
      </ol>
    </div>
  </section>;
}
