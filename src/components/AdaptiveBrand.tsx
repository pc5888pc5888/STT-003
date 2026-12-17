import { STT_MARK_SRC } from "../sttLogo";
const labels={en:"Governance Judgment & Institutional Design",ja:"ガバナンス判断・制度設計",ko:"거버넌스 판단 · 제도 설계"} as const;
export default function AdaptiveBrand({locale}:{locale:keyof typeof labels}){
return <span className="stt-adaptive-brand" lang={locale}><img src={STT_MARK_SRC} alt="" width={940} height={1259} decoding="async"/><span className="stt-adaptive-brand__text"><strong>STT Governance</strong><small>{labels[locale]}</small></span></span>;
}
