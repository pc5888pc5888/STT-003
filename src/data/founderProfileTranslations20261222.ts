import FACTS from "./founderProfileFacts20261222.json";

// Review candidate based on the owner's 2026-12-22 source document.
// These translations do not independently verify credentials or create official course titles.
export type FounderProfileLanguage = "en" | "ja" | "ko";

type ProfileTranslation = {
  professionalTitle: string;
  introduction: string;
  positions: Record<string, string>;
  expertiseIntroduction: string;
  expertise: Record<string, string>;
  pillarsTitle: string;
  pillars: Record<string, { title: string; detail: string }>;
  pillarConclusion: string;
  trainingTitle: string;
  trainingIntroduction: string;
  asOf: string;
  trainingSummary: string;
  credentialsSummary: string;
  trainingNote: string;
  courseGroups: Record<string, { title: string; detail: string }>;
  courseCountLabel: string;
  completionBadge: string;
  noAssessment: string;
  descriptiveCourseNames: Record<string, string>;
  descriptiveTitleNote: string;
  originalTitle: string;
  googleTitle: string;
  googleDescription: string;
  managementTitle: string;
  managementQualifications: Record<string, { title: string; trainingNote?: string }>;
};

const totals = FACTS.totals;

export const FOUNDER_PROFILE_TRANSLATIONS_20261222: Record<FounderProfileLanguage, ProfileTranslation> = {
  en: {
    professionalTitle: FACTS.identity.professionalTitleEn,
    introduction: "With a foundation in enterprise strategy and the integration of law and business, Dr. Chuang brings together law, strategy, business and management to address the long-term governance of enterprises, families and organizations. His work clarifies the substance of major decisions, authority and responsibility, conflicts of interest and unacceptable risks, then translates strategic direction into institutional arrangements that can be implemented, supervised and traced. AI extends research, analysis and coordination within these arrangements; major governance judgments and final decisions remain human responsibilities.",
    positions: {
      stt: "STT Governance | Founder and Chief Executive Officer",
      gcsda: "Chinese Corporate Strategy and Sustainable Development Association (GCSDA) | Founding Chair",
      taiwanhouse: "Taiwan House Cultural Development Association | Chief Sustainability Officer",
      mediareview: "Digital Media Compliance and Review Committee | Chair",
      fcu: "College of Business, Feng Chia University | Adjunct Assistant Professor",
      mmedia: "M Media Legal Strategy Column | Contributing Commentator",
    },
    expertiseIntroduction: "Governance connects enterprise strategy, legal institutions, organizational management, risk control and AI applications. The focus is on identifying the real issue, clarifying authority and responsibility, assessing risk and establishing institutional arrangements before major decisions are made.",
    expertise: {
      "Corporate Governance": "Corporate Governance",
      "Family Governance": "Family Governance",
      "Business Succession": "Business Succession",
      "Strategic Decision Assessment": "Strategic Decision Assessment",
      "Institutional Design": "Institutional Design",
      "Risk & Compliance": "Risk & Compliance",
      "Contract Governance": "Contract Governance",
      "AI Governance": "AI Governance",
    },
    pillarsTitle: "Four pillars of governance",
    pillars: {
      law: {
        title: "Law and institutional order",
        detail: "Legal relationships, contractual arrangements, rights and obligations, compliance and accountability establish the conditions within which enterprises operate and organizations make decisions. Law provides a basis for identifying risks and designing governance arrangements before problems arise, as well as for resolving disputes.",
      },
      strategy: {
        title: "Strategy and major decisions",
        detail: "Enterprise direction, strategic choices, the allocation of control, family succession and organizational transformation are considered through the interests, risks, responsibilities and long-term effects of different options. The purpose is to establish a coherent governance direction that can endure uncertainty.",
      },
      business: {
        title: "Business and value creation",
        detail: "Business operations, business models, resource allocation, stakeholders and sustainable development shape how value is created and sustained. Commercial activity is connected with governance responsibilities, long-term interests and public trust.",
      },
      management: {
        title: "Management and institutional implementation",
        detail: "Organizational authority and responsibility, internal controls, supervision, operating processes and AI applications turn strategy and governance decisions into everyday practice, with corresponding mechanisms for execution, evaluation, oversight and accountability.",
      },
    },
    pillarConclusion: "Law establishes order, strategy sets direction, business creates value and management puts institutions into practice. Governance connects these four pillars so that organizational capabilities can sustain strategic direction and responsibility over time.",
    trainingTitle: "Professional qualifications and continuing education",
    trainingIntroduction: "Continuing education connects AI applications, enterprise deployment, human-agent collaboration, evaluation, context use and agent architectures with sustainability, carbon reduction and compliance. The focus is on understanding technical capabilities and limits, and translating that understanding into clear authorization, oversight and accountability.",
    asOf: "As of",
    trainingSummary: `Dr. Chuang has completed ${totals.anthropic} Anthropic / Claude Academy courses and studies, comprising ${totals.badges} official course completion records (Course Completion Badges) and ${totals.noAssessment} completed thematic studies.`,
    credentialsSummary: `The record also includes ${totals.google} education application credential (Google for Education | Gemini Certified Educator) and ${totals.management} qualifications in sustainability, carbon reduction and compliance management, bringing the total to ${totals.all} professional qualifications and completed studies.`,
    trainingNote: `Course completion records document learning outcomes at the course level. The ${totals.noAssessment} thematic studies were completed under course arrangements that do not include a test. Courses and studies, education application credentials and management qualifications are listed separately according to their nature.`,
    courseGroups: {
      enterprise: {
        title: "Enterprise AI Governance & Human-Agent Collaboration",
        detail: "Enterprise deployment, human-agent teams and evaluation are considered in relation to authorization, internal control, organizational decisions and human oversight.",
      },
      technical: {
        title: "Claude Technical Practice",
        detail: "The Claude ecosystem, software development, APIs, cloud integration, context use and the AI-native software development life cycle support an understanding of technical dependencies, execution limits and management needs.",
      },
      fluency: {
        title: "AI Fluency, Education & Research",
        detail: "AI fluency includes understanding capabilities and limitations, judging the reliability of outputs and using AI responsibly across work, education and research.",
      },
      agents: {
        title: "Agentic AI, Model Context Protocol & Workflow",
        detail: "MCP servers, agent skills, subagents and workflows are considered alongside task boundaries, tool permissions, verification and human decision-making within accountable organizational processes.",
      },
    },
    courseCountLabel: "courses and studies",
    completionBadge: "Course completion record",
    noAssessment: "Thematic study | Completed",
    descriptiveCourseNames: {
      "technical-12": "AI-native SDLC handbook",
      "fluency-11": "AI fluency for scientists (beta)",
      "fluency-12": "pK–12 AI fluency train-the-trainer program",
    },
    descriptiveTitleNote: "descriptive translation",
    originalTitle: "Original Chinese designation:",
    googleTitle: "Education credential",
    googleDescription: "Gemini education application credential.",
    managementTitle: "Sustainability, carbon reduction and compliance qualifications",
    managementQualifications: {
      "CEO 國際認證中心｜永續發展碳管理 SDCMM 甲級管理師認證": {
        title: "SDCMM Class A Management Certification in Sustainability and Carbon Management",
      },
      "CEO 國際認證中心｜ESG 不動產淨零 RENZM 甲級管理師認證": {
        title: "RENZM Class A Management Certification in ESG Real Estate Net Zero",
      },
      "中華經濟研究院 綠色經濟研究中心｜減碳管理師 Carbon Reduction Professional 認證": {
        title: "Carbon Reduction Professional Certification",
      },
      "CEO 國際認證中心｜兩岸勞資法務管理 甲級管理師認證｜相關訓練課程經 TÜV Rheinland 審查認證": {
        title: "Class A Management Certification in Cross-Strait Labor and Employment Legal Affairs",
        trainingNote: "The related training course was reviewed and certified by TÜV Rheinland.",
      },
    },
  },
  ja: {
    professionalTitle: "企業ガバナンス戦略家・ガバナンス／リスク／コンプライアンス制度設計専門家",
    introduction: "莊博士は企業戦略と法務・ビジネスの統合を専門的な基盤とし、法律、戦略、商業、管理の四領域を通じて、企業、家族、組織の長期的なガバナンスに取り組んでいます。重大な意思決定における問題の本質、権限と責任、利益相反、許容できないリスクを明確にし、戦略の方向性を実行・監督・追跡可能な制度設計へとつなげます。AIはその枠組みの中で調査、分析、協働の能力を広げますが、重大なガバナンス判断と最終決定の責任は人間が負います。",
    positions: {
      stt: "STT Governance｜創設者・最高経営責任者",
      gcsda: "中華企業戦略持続可能発展学会（GCSDA）｜創設理事長",
      taiwanhouse: "台湾厝文化発展協会｜最高サステナビリティ責任者",
      mediareview: "デジタルメディア・コンプライアンス審査委員会｜委員長",
      fcu: "逢甲大学商学院｜兼任助理教授",
      mmedia: "Mメディア法律戦略コラム｜寄稿評論家",
    },
    expertiseIntroduction: "ガバナンスを中心に、企業戦略、法制度、組織管理、リスク管理、AI活用を結びつけます。重大な意思決定に先立ち、問題を特定し、権限と責任を明確にし、リスクを判断したうえで、必要な制度を整えることを重視しています。",
    expertise: {
      "Corporate Governance": "企業ガバナンス",
      "Family Governance": "ファミリーガバナンス",
      "Business Succession": "事業承継",
      "Strategic Decision Assessment": "重大な戦略的意思決定の判断",
      "Institutional Design": "制度設計",
      "Risk & Compliance": "リスク管理とコンプライアンス",
      "Contract Governance": "契約ガバナンス",
      "AI Governance": "AIガバナンス",
    },
    pillarsTitle: "ガバナンスを支える四つの専門領域",
    pillars: {
      law: {
        title: "法律と制度秩序",
        detail: "法律関係、契約、権利義務、法令遵守、責任の所在から、企業経営と組織の意思決定に関わる制度的条件を理解します。法律を事後の紛争処理だけでなく、事前のリスク特定とガバナンス制度の設計にもつなげます。",
      },
      strategy: {
        title: "戦略と重大な意思決定",
        detail: "企業の発展方向、重要な戦略的選択、経営権の配分、家族承継、組織変革を対象に、各選択肢の利益、リスク、責任、長期的影響を検討します。不確実な環境でも一貫性と継続性を保てるガバナンスの方向性を考えます。",
      },
      business: {
        title: "商業と価値創造",
        detail: "企業経営、ビジネスモデル、資源配分、ステークホルダー、持続可能な発展から、企業価値が形成され継続する条件を理解します。商業活動をガバナンス上の責任、長期的利益、社会的信頼と結びつけます。",
      },
      management: {
        title: "管理と制度の実行",
        detail: "組織の権限と責任、内部統制、管理監督、業務プロセス、AI活用を通じて、企業戦略とガバナンス判断を日々の組織運営へとつなげます。実行、評価、監督、責任に対応する仕組みを整えます。",
      },
    },
    pillarConclusion: "法律が秩序を築き、戦略が方向を定め、商業が価値を生み、管理が制度を実行します。ガバナンスは四領域を統合し、組織の能力が戦略と責任を長期にわたり支えられるようにします。",
    trainingTitle: "専門資格と継続研修",
    trainingIntroduction: "AI活用、企業導入、人間とエージェントの協働、評価、コンテキスト活用、エージェント構成の研修を、持続可能性、炭素削減、コンプライアンスと結びつけています。技術の能力と限界を理解し、明確な権限委任、監督、責任の仕組みへとつなげることを重視しています。",
    asOf: "基準日：",
    trainingSummary: `莊博士はAnthropic／Claude Academyの${totals.anthropic}講座・研修を修了しています。内訳は公式の講座修了証明（Course Completion Badges）${totals.badges}件と、修了済みのテーマ別研修${totals.noAssessment}件です。`,
    credentialsSummary: `Google for Education｜Gemini Certified Educatorの教育活用資格${totals.google}件と、持続可能性・炭素削減・コンプライアンス管理に関する資格${totals.management}件を合わせ、専門資格と修了済み研修は合計${totals.all}件です。`,
    trainingNote: `講座修了証明は、講座単位の学習成果を記録するものです。${totals.noAssessment}件のテーマ別研修は、講座の構成上、試験を設けていません。講座・研修、教育活用資格、管理関連資格は、それぞれの性質に応じて分けて掲載しています。`,
    courseGroups: {
      enterprise: {
        title: "企業向けAIガバナンスと人間・エージェントの協働",
        detail: "企業導入、人間とエージェントのチーム、AI評価を、権限委任、内部統制、組織の意思決定、人間による監督と関連づけて学びます。",
      },
      technical: {
        title: "Claude技術実務",
        detail: "Claudeのエコシステム、ソフトウェア開発、API、クラウド連携、コンテキスト活用、AIネイティブな開発ライフサイクルを通じ、技術的依存関係、実行上の制約、管理上の要件を理解します。",
      },
      fluency: {
        title: "AIリテラシー・教育・研究",
        detail: "AIの能力と限界、出力の信頼性を判断し、仕事、教育、研究の各場面で責任ある活用を行うための理解を深めます。",
      },
      agents: {
        title: "エージェント型AI・Model Context Protocol・ワークフロー",
        detail: "MCPサーバー、エージェントスキル、サブエージェント、ワークフローを、任務の境界、ツールの利用権限、結果の検証、人間による意思決定と結びつけます。",
      },
    },
    courseCountLabel: "講座・研修",
    completionBadge: "講座修了証明",
    noAssessment: "テーマ別研修｜修了済み",
    descriptiveCourseNames: {
      "technical-12": "AIネイティブSDLCハンドブック",
      "fluency-11": "科学者のためのAIリテラシー（ベータ版）",
      "fluency-12": "pK–12 AIリテラシー講師養成研修",
    },
    descriptiveTitleNote: "内容説明のための訳名",
    originalTitle: "中国語の原名称：",
    googleTitle: "教育活用資格",
    googleDescription: "Geminiの教育活用に関する資格。",
    managementTitle: "持続可能性・炭素削減・コンプライアンス管理資格",
    managementQualifications: {
      "CEO 國際認證中心｜永續發展碳管理 SDCMM 甲級管理師認證": {
        title: "持続可能な発展・炭素管理 SDCMM 甲級管理師資格",
      },
      "CEO 國際認證中心｜ESG 不動產淨零 RENZM 甲級管理師認證": {
        title: "ESG不動産ネットゼロ RENZM 甲級管理師資格",
      },
      "中華經濟研究院 綠色經濟研究中心｜減碳管理師 Carbon Reduction Professional 認證": {
        title: "炭素削減管理師 Carbon Reduction Professional 資格",
      },
      "CEO 國際認證中心｜兩岸勞資法務管理 甲級管理師認證｜相關訓練課程經 TÜV Rheinland 審查認證": {
        title: "台湾海峡両岸の労使法務管理 甲級管理師資格",
        trainingNote: "関連する研修課程はTÜV Rheinlandの審査・認証を受けています。",
      },
    },
  },
  ko: {
    professionalTitle: "기업 거버넌스 전략가 · 거버넌스·위험·준법 제도 설계 전문가",
    introduction: "좡 박사는 기업 전략과 법률·비즈니스의 통합을 전문적 기반으로 삼아 법률, 전략, 비즈니스, 관리의 네 영역에서 기업과 가족, 조직의 장기적 거버넌스를 다룹니다. 중대한 결정에서 문제의 본질, 권한과 책임, 이해 충돌, 수용할 수 없는 위험을 명확히 하고, 전략적 방향을 실행·감독·추적 가능한 제도로 연결합니다. AI는 이러한 체계 안에서 연구, 분석, 협업 역량을 확장하며, 중대한 거버넌스 판단과 최종 결정의 책임은 인간에게 있습니다.",
    positions: {
      stt: "STT Governance | 창립자 겸 최고경영자",
      gcsda: "중화기업전략지속가능발전학회(GCSDA) | 창립 이사장",
      taiwanhouse: "타이완 주거문화발전협회 | 최고지속가능경영책임자",
      mediareview: "디지털 미디어 준법 및 심사위원회 | 위원장",
      fcu: "펑자대학교 경영대학 | 겸임 조교수",
      mmedia: "M 미디어 법률전략 칼럼 | 특별 기고 논평가",
    },
    expertiseIntroduction: "거버넌스를 중심으로 기업 전략, 법 제도, 조직 관리, 위험 통제와 AI 활용을 연결합니다. 중대한 의사결정에 앞서 문제를 파악하고 권한과 책임을 명확히 하며, 위험을 판단하고 필요한 제도를 마련하는 데 초점을 둡니다.",
    expertise: {
      "Corporate Governance": "기업 거버넌스",
      "Family Governance": "가족 거버넌스",
      "Business Succession": "기업 승계와 계승",
      "Strategic Decision Assessment": "중대한 전략적 의사결정 판단",
      "Institutional Design": "제도 설계",
      "Risk & Compliance": "위험 관리와 준법",
      "Contract Governance": "계약 거버넌스",
      "AI Governance": "AI 거버넌스",
    },
    pillarsTitle: "거버넌스를 뒷받침하는 네 전문 영역",
    pillars: {
      law: {
        title: "법률과 제도적 질서",
        detail: "법률관계, 계약, 권리와 의무, 준법, 책임 소재를 바탕으로 기업 경영과 조직 의사결정의 제도적 조건을 이해합니다. 법률을 사후 분쟁 해결의 근거와 함께 사전 위험 파악 및 거버넌스 제도 설계의 기반으로 삼습니다.",
      },
      strategy: {
        title: "전략과 중대한 의사결정",
        detail: "기업의 발전 방향, 중요한 전략적 선택, 경영권 배분, 가족 승계와 조직 전환을 다루며, 선택마다 수반되는 이해관계, 위험, 책임과 장기적 영향을 검토합니다. 불확실한 환경에서도 일관성과 연속성을 유지하는 거버넌스 방향을 모색합니다.",
      },
      business: {
        title: "비즈니스와 가치 창출",
        detail: "기업 경영, 비즈니스 모델, 자원 배분, 이해관계자와 지속가능한 발전을 통해 기업 가치가 형성되고 이어지는 조건을 이해합니다. 비즈니스 활동을 거버넌스 책임, 장기적 이익과 사회적 신뢰에 연결합니다.",
      },
      management: {
        title: "관리와 제도의 실행",
        detail: "조직의 권한과 책임, 내부 통제, 관리·감독, 업무 절차와 AI 활용에 초점을 맞춰 기업 전략과 거버넌스 결정을 일상적 조직 운영에 연결합니다. 실행, 평가, 감독과 책임에 필요한 체계를 마련합니다.",
      },
    },
    pillarConclusion: "법률은 질서를 세우고 전략은 방향을 정하며 비즈니스는 가치를 창출하고 관리는 제도를 실행합니다. 거버넌스는 이 네 영역을 통합하여 조직의 역량이 전략과 책임을 장기적으로 뒷받침하도록 합니다.",
    trainingTitle: "전문 자격과 지속적 연수",
    trainingIntroduction: "AI 활용, 기업 도입, 인간과 에이전트의 협업, 평가, 컨텍스트 활용, 에이전트 구조에 관한 학습을 지속가능성, 탄소 감축과 준법에 연결합니다. 기술의 역량과 한계를 이해하고 이를 명확한 권한 위임, 감독과 책임 체계로 전환하는 데 초점을 둡니다.",
    asOf: "기준일:",
    trainingSummary: `좡 박사는 Anthropic / Claude Academy의 과정과 연수 ${totals.anthropic}개를 이수했습니다. 공식 과정 이수 증명(Course Completion Badges) ${totals.badges}개와 이수 완료한 주제별 연수 ${totals.noAssessment}개로 구성됩니다.`,
    credentialsSummary: `Google for Education｜Gemini Certified Educator 교육 활용 자격 ${totals.google}개와 지속가능성·탄소 감축·준법 관리 자격 ${totals.management}개를 합쳐 전문 자격과 이수한 연수는 총 ${totals.all}개입니다.`,
    trainingNote: `과정 이수 증명은 개별 과정 수준의 학습 성과를 기록합니다. 주제별 연수 ${totals.noAssessment}개는 과정 구성에 따라 시험을 두지 않습니다. 과정·연수, 교육 활용 자격, 관리 자격은 각각의 성격에 따라 구분하여 제시합니다.`,
    courseGroups: {
      enterprise: {
        title: "기업 AI 거버넌스와 인간·에이전트 협업",
        detail: "기업 도입, 인간과 에이전트의 팀 구성, AI 평가를 권한 위임, 내부 통제, 조직 의사결정과 인간의 감독에 연결합니다.",
      },
      technical: {
        title: "Claude 기술 실무",
        detail: "Claude 생태계, 소프트웨어 개발, API, 클라우드 통합, 컨텍스트 활용과 AI 네이티브 개발 생명주기를 통해 기술적 의존 관계, 실행상의 한계와 관리 요건을 이해합니다.",
      },
      fluency: {
        title: "AI 리터러시·교육·연구",
        detail: "AI의 역량과 한계를 이해하고 출력의 신뢰성을 판단하며 업무, 교육과 연구에서 책임 있게 활용하는 능력을 다룹니다.",
      },
      agents: {
        title: "에이전트형 AI·Model Context Protocol·워크플로",
        detail: "MCP 서버, 에이전트 스킬, 하위 에이전트와 워크플로를 임무 범위, 도구 사용 권한, 결과 검증과 인간의 의사결정에 연결합니다.",
      },
    },
    courseCountLabel: "과정·연수",
    completionBadge: "과정 이수 증명",
    noAssessment: "주제별 연수 | 이수 완료",
    descriptiveCourseNames: {
      "technical-12": "AI 네이티브 SDLC 핸드북",
      "fluency-11": "과학자를 위한 AI 리터러시(베타)",
      "fluency-12": "pK–12 AI 리터러시 강사 양성 과정",
    },
    descriptiveTitleNote: "내용 설명을 위한 번역명",
    originalTitle: "중국어 원명:",
    googleTitle: "교육 활용 자격",
    googleDescription: "Gemini 교육 활용 자격.",
    managementTitle: "지속가능성·탄소 감축·준법 관리 자격",
    managementQualifications: {
      "CEO 國際認證中心｜永續發展碳管理 SDCMM 甲級管理師認證": {
        title: "지속가능발전·탄소 관리 SDCMM 갑급 관리사 자격",
      },
      "CEO 國際認證中心｜ESG 不動產淨零 RENZM 甲級管理師認證": {
        title: "ESG 부동산 넷제로 RENZM 갑급 관리사 자격",
      },
      "中華經濟研究院 綠色經濟研究中心｜減碳管理師 Carbon Reduction Professional 認證": {
        title: "탄소 감축 관리사 Carbon Reduction Professional 자격",
      },
      "CEO 國際認證中心｜兩岸勞資法務管理 甲級管理師認證｜相關訓練課程經 TÜV Rheinland 審查認證": {
        title: "양안 노사 법무 관리 갑급 관리사 자격",
        trainingNote: "관련 연수 과정은 TÜV Rheinland의 심사와 인증을 받았습니다.",
      },
    },
  },
};
