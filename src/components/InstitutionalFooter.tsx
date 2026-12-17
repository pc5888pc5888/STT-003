import { useSyncExternalStore, type ReactNode } from "react";
import { Globe } from "lucide-react";
import { STT_OFFICIAL_LOGO_SRC, STT_MASTHEAD_SRCSET } from "../sttLogo";

type Group = { title: string; links: ReactNode };
type FooterProps = {
  name: string;
  description: string;
  groups: Group[];
  utilities?: ReactNode;
  languages: ReactNode;
  navigationLabel: string;
  utilitiesLabel: string;
  languageLabel: string;
};

const narrowScreen = "(max-width: 620px)";
function subscribeToWidth(notify: () => void) {
  const media = window.matchMedia(narrowScreen);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export default function InstitutionalFooter(props: FooterProps) {
  const compact = useSyncExternalStore(subscribeToWidth,
    () => window.matchMedia(narrowScreen).matches, () => false);

  return (
    <footer id="site-footer" className="institutional-footer">
      <div className="footer-wrap">
        <div className="footer-identity">
          <a href="/" aria-label={props.name} style={{display:"block",maxWidth:338}}><img src={STT_OFFICIAL_LOGO_SRC} srcSet={STT_MASTHEAD_SRCSET} sizes="(max-width: 380px) 85vw, 338px" alt={props.name} width={7680} height={1897} loading="lazy" style={{display:"block",width:"100%",height:"auto",objectFit:"contain",filter:"none",transform:"none",opacity:1}} /></a>
          <p>{props.description}</p>
        </div>
        <nav className="footer-directory" aria-label={props.navigationLabel}>
          {props.groups.map(({ title, links }) => {
            const entries = <div className="footer-entries">{links}</div>;
            return compact ? (
              <details key={title} className="footer-group">
                <summary>{title}</summary>
                {entries}
              </details>
            ) : (
              <div key={title} className="footer-group">
                <h2>{title}</h2>
                {entries}
              </div>
            );
          })}
        </nav>
        <div className="footer-base">
          {props.utilities && <nav className="footer-tools" aria-label={props.utilitiesLabel}>{props.utilities}</nav>}
          <nav className="footer-languages" aria-label={props.languageLabel}>
            <Globe size={15} strokeWidth={1.5} aria-hidden="true" />
            {props.languages}
          </nav>
        </div>
      </div>
    </footer>
  );
}
