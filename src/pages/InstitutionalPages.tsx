import PublicProfileLinks from "../components/PublicProfileLinks";
import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import UnifiedTitleHero from "../components/UnifiedTitleHero";

import FOUNDER_MASTER from "../data/founderProfileMaster20261217.json";
import AUTHOR_PROFILE from "../data/authorProfile.json";

const M_MEDIA_URL = "https://94m.com.tw/editors/ed55fc";

function usePageMeta(title:string, description:string){
  useEffect(()=>{
    document.title=title;
    let meta=document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if(!meta){
      meta=document.createElement("meta");
      meta.name="description";
      document.head.appendChild(meta);
    }
    meta.content=description;
  },[title,description]);
}

function Section({kicker,title,children,id}:{kicker?:string;title:string;children:ReactNode;id?:string}){
  return <section className="stt-inst-section" id={id}><div className="stt-inst-shell">{kicker&&<p className="stt-inst-kicker">{kicker}</p>}<h2>{title}</h2><div className="stt-inst-body">{children}</div></div></section>;
}

export function AboutPage(){
  usePageMeta("關於 STT Governance｜治理判讀與制度設計","STT Governance 是以重大決策、企業與家族治理為核心的治理判讀與制度設計平台。");
  return <div className="stt-inst-page">
    <UnifiedTitleHero
      kicker="ABOUT STT GOVERNANCE"
      title="STT Governance 不是一般顧問公司，而是高位階治理文明平台。"
      subtitle="STT 不以提供更多意見為目的，而是建立可以承擔後果的治理秩序。"
      lead="STT Governance 是以重大決策、企業與家族治理為核心的治理判讀與制度設計平台；當一個問題同時牽涉策略、權力、證據、責任、法遵或家族關係時，STT 先建立治理結構，再讓適當的專業工具進入。"
      image="/visual-bank/stt/user-approved-six/about-stt.png"
      imagePosition="center right"
      id="about-title"
    />

    <Section kicker="POSITION" title="STT 處理的，是不同專業之上的治理問題。">
      <p>STT 不把法律、財務、信託、AI 或策略各自當成孤立產品，而是先確認治理目的、權力邊界、證據基礎與不可承擔風險，再確認需要哪些專業工具，以及它們如何共同服務同一個決策。</p>
      <Link to="/how-stt-works">STT 如何判讀 →</Link>
    </Section>

    <Section kicker="ECOSYSTEM" title="一個母體，不同功能。">
      <div className="stt-inst-grid">
        <article><strong>STT Governance</strong><p>母平台、治理受理與最終制度整合。</p></article>
        <article><strong>ESGAI</strong><p>治理作業系統與幕僚層，支援資料、證據、政策與決策流程；不是平行品牌，也不是自動決策產品。</p></article>
        <article><strong>STT Press</strong><p>出版與治理文本。</p></article>
        <article><strong>STT Intelligence</strong><p>研究、判讀與長期知識資產。</p></article>
        <article><strong>GCSDA</strong><p>獨立組織，與 STT 分站運作。</p></article>
      </div>
    </Section>

    <Section kicker="HUMAN AUTHORITY｜頂層裁量" title="「AI 負責判斷之效率，人類重構決策之價值。」 莊鈞翔博士">
      <p><strong>STT</strong> 系統深度導入 AI 技術，極大化研究、文獻整理、數據比對與版本控管之綜效，協助企業全面跨越「資訊層」與「判斷層」之痛點。</p>
      <p style={{marginTop:18}}>然而，涉及重大治理判讀、權限授權與執行合規性，<strong>其終局決策權（Ultimate Decision-making）與信託責任（Fiduciary Duty），仍由人類決策者與治理程序全權承擔。</strong> 我們深信，技術輔助無上限，但唯有「核心決策與後果承擔」，是機器永遠無法跨越的邊界。</p>
      <Link to="/eric-chuang">莊鈞翔博士 →</Link>
    </Section>
  </div>;
}

export function EricPage(){
  usePageMeta("莊鈞翔博士｜治理判讀與制度設計｜STT Governance","莊鈞翔博士為 STT Governance 創辦人暨執行長，並負責制度設計與重大決策判讀；研究與實務聚焦企業策略、公司治理與法遵、家族企業接班及 AI 治理。");
  return <div className="stt-inst-page stt-eric-page">
    <UnifiedTitleHero
      kicker="CHUANG CHUN HSIANG Ph.D."
      title="創辦人暨執行長｜莊鈞翔博士"
      subtitle="Corporate Governance Strategist & GRC Architect｜企業治理策略家暨治理、風險與法遵制度設計專家"
      lead="以治理理解企業，以制度承接決策，以技術延伸治理能力。"
      image="/visual-approved/portraits-20261222/stt-founder-arms-crossed-original.webp"
      imageFit="contain"
      imagePosition="right bottom"
      id="eric-title"
    />
    {FOUNDER_MASTER.text.split(/\n\s*·─+·\s*\n/).filter(block=>block.trim()).map((block,index)=>{
      const lines=block.split("\n").map(line=>line.trim()).filter(Boolean).map(line=>line.replace(/\*\*/g,""));
      const heading=lines.shift() || "";
      return <Section key={index} title={heading.replace(/^[▊▎▮]\s*/,"")}>
        {lines.map((line,i)=> /^https:\/\//.test(line) ? <p key={i}><a href={line} target="_blank" rel="noopener noreferrer">{line}</a></p> : /^[▎▮]/.test(line) ? <p key={i}><strong>{line}</strong></p> : <p key={i} style={{marginTop:18,overflowWrap:"anywhere"}}>{line}</p>)}
        {heading.includes("Anthropic & Google") && <p>Claude Academy 研修屬課程完成徽章（Course Completion Badge），並非職業執照或獨立專業認證。</p>}
      </Section>;
    })}
    <Section kicker="RESEARCH & PUBLICATIONS" title="研究與出版">
      <p>莊博士的研究與出版主軸，長期圍繞企業接班、家族價值、公司治理、法遵導入、專業服務永續、AI Governance，以及「內在法遵」所延伸的人類判斷與決策主權。</p>
      <div className="stt-eric-publication-list">{AUTHOR_PROFILE.publications.map(title=><div className="stt-eric-publication-row" key={title}><b>PUBLICATION</b><div>{title}</div></div>)}</div>
      <Link to="/insights">進入研究與出版 →</Link>
    </Section>


    <Section title="治理委任"><Link to="/start">開始治理判讀 →</Link><PublicProfileLinks id="author-platforms" /></Section>
  </div>;
}

export function InstitutionsPage(){
  usePageMeta("機構合作｜STT Governance","STT Governance 與律師、會計師、信託、家族辦公室、金融及其他專業機構，以治理架構整合跨專業重大案件。");
  return <div className="stt-inst-page">
    <UnifiedTitleHero
      kicker="INSTITUTIONAL GOVERNANCE"
      title="當單一專業工具不足以處理整體治理問題，需要的是一個更上位的判讀架構。"
      titleLines={["當單一專業工具不足以處理整體治理問題，", "需要的是一個更上位的判讀架構。"]}
      lead="重大治理事件可能同時牽涉法律、財務、家族、策略、權力與執行；STT 負責治理整合與問題架構，各專業則在自身責任範圍內執行。"
      id="institutions-title"
    >
      <Link to="/start?type=institution">提出機構合作情境 →</Link>
    </UnifiedTitleHero>

    <Section kicker="WHO" title="適合合作的專業場景。">
      <p>律師事務所、會計師與稅務專業、信託與私人銀行、家族辦公室、證券/投行、企業董事與其他長期服務高資產家族或企業決策者之機構。</p>
    </Section>

    <Section kicker="COLLABORATION" title="合作不是互相導客，而是把複雜問題放回正確層級。">
      <p>可合作方向包括重大案件治理架構、家族與接班案件、AI 治理制度、Institutional Governance Protocol 與跨專業決策卷宗，實際合作範圍則依案件責任與保密需求另行確認。</p>
      <Link to="/start?type=institution">提出機構合作情境 →</Link>
    </Section>
  </div>;
}

export function PrivacyPage(){
  usePageMeta("隱私與資料使用｜STT Governance","STT Governance 網站表單與網站資料使用說明。");
  return <div className="stt-inst-page">
    <UnifiedTitleHero
      kicker="PRIVACY & DATA USE"
      title="隱私與資料使用"
      lead="第一次受理以整理治理情境與必要聯絡資訊為限，請勿提供身分證件、金融帳戶、醫療資料、完整營業秘密或其他不必要的敏感內容。"
      id="privacy-title"
    />
    <Section title="初次受理的必要資訊">
      <p>受理表收集姓名或稱謂、可回覆之聯絡方式、事件中的角色、目前發生的事情、不希望發生的結果、期待形成的狀態、決策期限與事件類型。</p>
      <p>本表不提供檔案上傳，請以足以理解情境的文字說明，避免提交不必要的個人或第三人敏感資料。</p>
    </Section>
    <Section title="表單寄送流程">
      <p>本站受理程式以 Resend 作為指定郵件寄送服務；只有郵件服務回覆受理時頁面才顯示送件成功，若部署環境尚未完成寄送設定或郵件服務未受理，系統會回報送件失敗而不把未寄出的內容宣告為成功，且送件不等於正式委任成立。</p>
      <p>目前受理程式未實作自建資料庫寫入；送件成功或失敗的程式日誌只記錄送件編號、受理類型與時間／狀態，不記錄表單全文。表單內容經郵件服務寄送至 STT 指定收件信箱；前往或使用外部郵件服務後，相關資料亦受該服務之條款與隱私規則約束。</p>
      <p>寄送失敗時，填寫內容保留在目前頁面，供檢查與重試；重新整理或離開頁面可能使尚未送出的內容消失。</p>
    </Section>
    <Section title="資料提供與後續處理">
      <p>初次提交只整理問題與下一步，進一步提供案件資料之前，應先確認正式受理範圍、資料需求與使用邊界。</p>
      <p>前往外部平台聯絡或瀏覽出版內容時，該平台依其自身服務條款與隱私規則處理相關資料。</p>
      <Link to="/professional-boundary">專業服務與資訊邊界 →</Link>
    </Section>
  </div>;
}

export function ProfessionalBoundaryPage(){
  usePageMeta("專業服務與資訊邊界｜STT Governance","STT Governance 的治理判讀、制度設計與外部專業協作邊界。");
  return <div className="stt-inst-page">
    <UnifiedTitleHero
      kicker="PROFESSIONAL BOUNDARY"
      title="治理判讀與專業服務邊界"
      lead="STT 網站內容用於說明治理方法、研究觀點與受理流程，不構成對特定個案的即時法律、稅務、投資、醫療或其他依法需由特定專業人員提供之意見；正式案件如需特定專業工作，則由客戶既有團隊或另行確認之適當專業執行。"
      id="boundary-title"
    />
  </div>;
}
