import PublicProfileLinks from "../components/PublicProfileLinks";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import UnifiedTitleHero from "../components/UnifiedTitleHero";
import AUTHOR_PROFILE from "../data/authorProfile.json";
import { AUTHOR_PROFILE_TRANSLATIONS } from "../data/authorProfileTranslations";
import FOUNDER_PROFILE_FACTS from "../data/founderProfileFacts20261222.json";
import { FOUNDER_PROFILE_TRANSLATIONS_20261222 } from "../data/founderProfileTranslations20261222";
import "../styles/founder-profile-20261222.css";

type Language = "en" | "ja" | "ko";
const data = {
  en: {
    title:"Founder & CEO | Chuang Chun-Hsiang, Ph.D.", subtitle:"Founder and Chief Executive Officer, STT Governance",
    role:"Governance interpretation and institutional design", roleText:"Dr. Chuang Chun-Hsiang is the founder and CEO of STT Governance. His work focuses on enterprise strategy, corporate governance and compliance, family business succession, organizational decision-making and AI governance. The priority is to identify the real issue, evidence, decision authority, accountability, available options and unacceptable risks before decisions become irreversible.",
    principle:"Governance interpretation begins by defining the decision correctly", principleText:"When business strategy, equity, family succession, legal risks, financial compliance, organizational change and AI intersect, the central question is not which professional should respond first. It is who has decision authority, which evidence supports the choice, who remains responsible and which outcomes cannot be accepted. Legal, financial, trust and technology professionals enter at the appropriate governance stage, without transferring ultimate responsibility.",
    domains:"Core governance domains",
    human:"Human decision authority", humanText:"AI may improve research and decision support, but the ultimate decision, delegation of authority and consequences remain the responsibility of human decision-makers. Models serve as governance staff, not autonomous governing authorities.",
    positions:"Current positions", positionNote:"These positions belong to their respective organizations. Listing them does not imply common ownership or founding responsibility. M Media is an independent third-party publisher.",
    publications:"Research and publications", publicationText:"Research interests include family business succession, corporate governance, compliance, professional-service sustainability, AI governance and the relationship between human judgment and decision sovereignty.",
    more:"Explore research and publications", intake:"Governance engagement", intakeText:"Before acting, establish the true question, unacceptable risks, competent decision-maker and person ultimately accountable.", action:"Start a governance review"
  },
  ja: {
    title:"創設者・CEO｜莊鈞翔博士",subtitle:"STT Governance 創設者・最高経営責任者",
    role:"ガバナンス判断と制度設計",roleText:"莊鈞翔博士はSTT Governanceの創設者兼CEOです。企業戦略、コーポレートガバナンスとコンプライアンス、ファミリー企業の事業承継、組織の意思決定、AIガバナンスを中心に活動しています。重大な決定が不可逆的な結果を招く前に、問題の本質、証拠、権限、責任、選択肢および許容できないリスクを明確にします。",
    principle:"ガバナンス判断とは、意思決定の問題を正しく定義すること",principleText:"経営戦略、株式構造、家族承継、法的リスク、財務コンプライアンス、組織変革、AIが交差する場合、まず誰に最終決定権があり、どの証拠が判断を支え、誰が責任を負うかを確認します。そのうえで法務、財務、信託、技術の専門家を適切な段階に配置します。",
    domains:"中核となるガバナンス領域",
    human:"最終決定の主権は人間にある",humanText:"AIの支援範囲が広がっても、重大な統治判断、権限委任、実行の可否、結果に対する最終責任は人間が負います。AIは統治の幕僚であり、意思決定主体の代替ではありません。",
    positions:"現任職務",positionNote:"各職務はそれぞれ独立した機関に属し、同一の所有関係や創設関係を意味しません。Mメディアは外部の第三者媒体です。",
    publications:"研究・出版",publicationText:"企業承継、家族価値、会社統治、法令遵守、専門サービスの持続可能性、AIガバナンス、人間の判断と意思決定主権を主な研究テーマとしています。",
    more:"研究・出版を見る",intake:"ガバナンスの相談",intakeText:"行動の前に、問題、許容できないリスク、意思決定権限、最終責任者を明確にします。",action:"ガバナンス判断を始める"
  },
  ko: {
    title:"창립자 겸 CEO | 좡쥔샹 박사",subtitle:"STT Governance 창립자 겸 최고경영자",
    role:"거버넌스 판단과 제도 설계",roleText:"좡쥔샹 박사는 STT Governance의 창립자 겸 CEO입니다. 기업 전략, 기업지배구조와 준법, 가족기업 승계, 조직 의사결정, AI 거버넌스를 주요 영역으로 삼습니다. 중대한 결정이 되돌릴 수 없는 결과로 이어지기 전에 문제의 본질, 증거, 권한, 책임, 대안 및 수용할 수 없는 위험을 명확히 합니다.",
    principle:"거버넌스 판단은 의사결정의 문제를 올바르게 정의하는 일",principleText:"사업 전략, 지분 구조, 가족 승계, 법적 위험, 재무 준법, 조직 변화, AI가 교차할 때 먼저 최종 결정권자, 판단을 뒷받침하는 증거, 책임 주체 및 감당할 수 없는 결과를 확인합니다. 이후 법률, 재무, 신탁 및 기술 전문가를 적절한 단계에 배치하되 최종 책임은 이전하지 않습니다.",
    domains:"핵심 거버넌스 영역",
    human:"최종 결정의 주권은 인간에게 있습니다",humanText:"AI가 정보 처리와 판단 지원을 강화하더라도 중대한 거버넌스 판단, 권한 위임, 실행 여부 및 결과에 대한 최종 책임은 인간 의사결정자에게 있습니다. AI는 거버넌스 참모이지 독립된 결정권자가 아닙니다.",
    positions:"현재 직책",positionNote:"각 직책은 별개 기관에 속하며 동일한 소유관계나 창립 관계를 뜻하지 않습니다. M 미디어는 외부 제3자 매체입니다.",
    publications:"연구와 출판",publicationText:"기업 승계, 가족 가치, 기업지배구조, 준법, 전문 서비스 지속가능성, AI 거버넌스, 인간의 판단과 의사결정 주권을 다룹니다.",
    more:"연구와 출판 보기",intake:"거버넌스 의뢰",intakeText:"실행에 앞서 문제의 본질, 수용할 수 없는 위험, 결정권자 및 최종 책임자를 확인합니다.",action:"거버넌스 판단 시작"
  }
} as const;

export default function EricLocalized({lang}:{lang:Language}) {
  const t = data[lang];
  const translated = AUTHOR_PROFILE_TRANSLATIONS[lang];
  const profile = FOUNDER_PROFILE_TRANSLATIONS_20261222[lang];
  const facts = FOUNDER_PROFILE_FACTS;
  useEffect(() => {
    document.title = t.title + " | STT Governance";
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.content = t.roleText;
  },[lang,t]);
  return <div className="stt-inst-page stt-eric-page stt-profile-20261222" lang={lang} data-profile-version={facts.version}>
    <UnifiedTitleHero kicker="STT GOVERNANCE" title={t.title} subtitle={t.subtitle} lead={t.roleText}
      image="/visual-approved/portraits-20261222/stt-founder-arms-crossed-original.webp"
      imageFit="contain" imagePosition="right bottom" id={lang+"-eric-title"} />
    <section id="profile-overview" className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">GOVERNANCE ROLE</p><h2>{profile.professionalTitle}</h2><div className="stt-inst-body"><p>{profile.introduction}</p></div></div></section>
    <section id="profile-positions" className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">CURRENT POSITIONS</p><h2>{t.positions}</h2><div className="stt-inst-body"><div className="stt-eric-position-list">{facts.positions.map(position=><div className="stt-eric-position-row" key={position.id} data-position-id={position.id}><b>POSITION</b><div lang={profile.positions[position.id] ? lang : "zh-Hant"}>{profile.positions[position.id] ?? position.labelZh}</div></div>)}</div><p className="stt-eric-position-note">{t.positionNote}</p></div></div></section>
    <section className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">DECISION AUTHORITY</p><h2>{t.principle}</h2><div className="stt-inst-body"><p>{t.principleText}</p></div></div></section>
    <section id="profile-expertise" className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">CORE GOVERNANCE DOMAINS</p><h2>{t.domains}</h2><div className="stt-inst-body"><p>{profile.expertiseIntroduction}</p><div className="stt-inst-grid stt-eric-domain-grid">{facts.expertise.map((area,i)=><article key={area.en} data-expertise={area.en}><span className="stt-eric-domain-number">{String(i+1).padStart(2,"0")}</span><h3>{profile.expertise[area.en] ?? area.en}</h3>{lang!=="en"&&<p lang="en">{area.en}</p>}</article>)}</div></div></div></section>
    <section className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">LAW · STRATEGY · BUSINESS · MANAGEMENT</p><h2>{profile.pillarsTitle}</h2><div className="stt-inst-body"><div className="stt-inst-grid stt-profile-pillar-grid">{facts.pillars.map(pillar=><article key={pillar.id} data-pillar-id={pillar.id}><p className="stt-inst-kicker" lang="en">{pillar.nameEn}</p><h3>{profile.pillars[pillar.id].title}</h3><p>{profile.pillars[pillar.id].detail}</p></article>)}</div><p>{profile.pillarConclusion}</p></div></div></section>
    <section id="profile-publications" className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">RESEARCH & PUBLICATIONS</p><h2>{t.publications}</h2><div className="stt-inst-body"><p>{t.publicationText}</p><div className="stt-eric-publication-list">{AUTHOR_PROFILE.publications.map(title=><div className="stt-eric-publication-row" key={title}><b>PUBLICATION</b><div lang={translated[title] && translated[title] !== title ? lang : "zh-Hant"}>{translated[title] ?? title}</div></div>)}</div><Link to={"/"+lang+"/insights"}>{t.more} →</Link><PublicProfileLinks id="author-platforms" /></div></div></section>
    <section id="profile-training" className="stt-inst-section" aria-labelledby={lang+"-eric-training"}>
      <div className="stt-inst-shell">
        <p className="stt-inst-kicker">PROFESSIONAL QUALIFICATIONS & TRAINING</p>
        <h2 id={lang+"-eric-training"}>{profile.trainingTitle}</h2>
        <div className="stt-inst-body">
          <p>{profile.trainingIntroduction}</p>
          <div className="stt-profile-training-summary">
            <p>{profile.asOf} <time dateTime={facts.version}>{facts.version.replace(/-/g,"/")}</time></p>
            <p>{profile.trainingSummary}</p>
            <p>{profile.credentialsSummary}</p>
          </div>
          <p>{profile.trainingNote}</p>
          {facts.trainingGroups.map(group=><details className="stt-profile-course-group" key={group.id} open={group.id==="enterprise"} data-training-group={group.id}>
            <summary><span>{profile.courseGroups[group.id].title}</span><span className="stt-profile-course-count">{group.courses.length} {profile.courseCountLabel}</span></summary>
            <p>{profile.courseGroups[group.id].detail}</p>
            <ol className="stt-profile-course-list">
              {group.courses.map(course=><li key={course.id} data-course-id={course.id} data-completion={course.completion}>
                <div>
                  <strong lang={course.titleEn ? "en" : lang}>{course.titleEn ?? profile.descriptiveCourseNames[course.id]}</strong>
                  {!course.titleEn&&<> <span>({profile.descriptiveTitleNote})</span><p className="stt-profile-course-source">{profile.originalTitle} <span lang="zh-Hant">{course.titleZh}</span></p></>}
                </div>
                <span className="stt-profile-course-status">{course.completion==="completion-badge" ? profile.completionBadge : profile.noAssessment}</span>
              </li>)}
            </ol>
          </details>)}
          <h3>{profile.googleTitle}</h3>
          <p lang="en">{facts.google.title}</p>
          <p>{profile.googleDescription}</p>
          <h3>{profile.managementTitle}</h3>
          <ol className="stt-profile-course-list">
            {facts.managementQualifications.map(qualification=><li key={qualification} data-management-qualification={qualification}>
              <div>
                <p>{profile.managementQualifications[qualification].title}</p>
                <p className="stt-profile-course-source">{profile.originalTitle} <span lang="zh-Hant">{qualification}</span></p>
                {profile.managementQualifications[qualification].trainingNote&&<p>{profile.managementQualifications[qualification].trainingNote}</p>}
              </div>
            </li>)}
          </ol>
        </div>
      </div>
    </section>
    <section className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">HUMAN AUTHORITY</p><h2>{t.human}</h2><div className="stt-inst-body"><p>{t.humanText}</p></div></div></section>
    <section id="profile-engagement" className="stt-inst-section"><div className="stt-inst-shell"><p className="stt-inst-kicker">GOVERNANCE INTAKE</p><h2>{t.intake}</h2><div className="stt-inst-body"><p>{t.intakeText}</p><Link to={"/"+lang+"/start"}>{t.action} →</Link></div></div></section>
  </div>;
}
