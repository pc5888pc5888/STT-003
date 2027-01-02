import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ARTICLE_INDEX, type ArticleDocument } from '../data/articleArchive';
import { SERIES, isoDate } from '../data/contentRegistry';
import NotFound from '../components/NotFound';
import ArticleShare from './ArticleShare';
import '../styles/article-archive.css';
import { articleReadingView, ARTICLE_COPYRIGHT, COLUMN_ARTWORK } from '../data/articleReadingView';
import { normalizeArticleParagraphIndentation } from '../data/articleTypography';

export function ArticleContent({ article: source }: { article: ArticleDocument }) {
  const article = articleReadingView(source);
  const intro = article.intro!;
  const artwork = article.columnArtwork || COLUMN_ARTWORK[article.series as keyof typeof COLUMN_ARTWORK];
  const isCurrentLegalEdition = article.publicationEdition === 'legal-insights-20261221' || article.publicationEdition === 'legal-column-20261225' || article.publicationEdition === 'legal-column-20261228' || article.publicationEdition === 'legal-column-20261230' || article.publicationEdition === 'legal-column-20270102';
  const series = SERIES.find(item => item.key === article.series);
  const isSttPublication = article.sourceRelation === 'stt';
  const related = ARTICLE_INDEX.filter(item => item.series === article.series && item.id !== article.id).slice(0, 3);
  return <div className="stt-archive" data-preserve-source>
    <nav className="stt-archive-breadcrumb" aria-label="文章導覽"><Link to="/insights">研究與出版</Link><span aria-hidden="true">／</span><Link to="/columns">專欄與報導</Link><span aria-hidden="true">／</span><Link to={series?.route || '/columns'}>{series?.label}</Link></nav>
    <article aria-labelledby="archive-title">
      <header className="stt-archive-heading">
        <p className="stt-archive-kicker">{series?.label || '專欄與報導'}</p>
        <h1 id="archive-title">{intro.title}</h1>
        {intro.subtitles.map((text, index) => <p className="stt-archive-subtitle" key={index}>{text}</p>)}
        <div className="stt-archive-heading-rule" aria-hidden="true" />
        {intro.subjects.map((text, index) => <p className="stt-archive-interview" key={index}>{text}</p>)}
        {isSttPublication && article.series === 'legal' ? <div className="stt-archive-author" style={{display:'block',lineHeight:1.8}}><p><strong>中華企業策略永續發展學會 創會理事長</strong></p><p><strong>企業治理策略師・內在法遵架構者</strong></p><p>作者<Link to="/eric-chuang"><strong>莊鈞翔 博士</strong></Link></p></div> : <p className="stt-archive-author"><span>作者</span><span aria-hidden="true">｜</span><Link to="/eric-chuang">莊鈞翔 博士</Link></p>}
        <div className="stt-archive-publication"><span>{isSttPublication ? '發表日期' : '原刊日期'} <time dateTime={isoDate(article.date)}>{article.date}</time></span>{isSttPublication ? <span className="stt-archive-source">{article.sourcePublisher || 'STT Governance｜策略智庫智慧治理'}</span> : <a className="stt-archive-source" href={article.sourceUrl} target="_blank" rel="noopener noreferrer">原刊於 {article.sourcePublisher || 'M 傳媒'} ↗<span className="stt-library-sr-only">（另開分頁）</span></a>}</div>
      </header>
      <figure className="stt-archive-cover"><img src={article.cover.src} alt={article.cover.alt} width={article.cover.width} height={article.cover.height} decoding="async" fetchPriority="high" /></figure>
      {article.toc.length > 1 && <details className="stt-archive-toc"><summary>本文目錄</summary><nav aria-label="本文目錄"><ul>{article.toc.map(item => <li key={item.id}><a href={'#' + item.id}>{item.title}</a></li>)}</ul></nav></details>}
      {article.css && <style>{article.css}</style>}
      <div className="stt-article-body" data-article-id={article.id} data-publication-edition={article.publicationEdition} dangerouslySetInnerHTML={{ __html: normalizeArticleParagraphIndentation(article.html) }} />
      {intro.editorialNotes.length > 0 && <aside className="stt-archive-editorial-note" aria-label="編輯說明">{intro.editorialNotes.map((text, index) => <p key={index}>{text}</p>)}</aside>}
      {!isCurrentLegalEdition && <footer className="stt-archive-copyright"><p>{ARTICLE_COPYRIGHT}</p></footer>}
      {artwork && <figure className="stt-archive-column-artwork"><img {...artwork} loading="lazy" decoding="async" /></figure>}
      <ArticleShare key={article.id} path={article.path} />
    </article>
    <aside className="stt-archive-related" aria-labelledby="related-title"><h2 id="related-title">繼續閱讀</h2><ul>{related.map(item => <li key={item.id}><Link to={item.path}>{item.title}</Link></li>)}</ul><div className="stt-archive-actions"><Link to={series?.route || '/columns'}>返回{series?.label || '專欄總覽'} →</Link><Link to="/books">研究與出版著作 →</Link><Link to="/start">開始治理判讀 →</Link></div></aside>
  </div>;
}

function embeddedArticle(id: string | undefined): ArticleDocument | undefined {
  if (typeof document === 'undefined') return undefined;
  const node = document.getElementById('stt-article-data');
  if (!node?.textContent) return undefined;
  try { const data = JSON.parse(node.textContent) as ArticleDocument; return data.id === id ? data : undefined; } catch { return undefined; }
}
export default function ArticleArchive() {
  const { id: routeId } = useParams();
  const { search, hash } = useLocation();
  const requestedPath = `/columns/articles/${routeId}`;
  const record = ARTICLE_INDEX.find(item => item.path === requestedPath || item.id === routeId);
  const id = record?.id;
  const known = Boolean(record);
  const [article, setArticle] = useState<ArticleDocument | undefined>(() => embeddedArticle(id));
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    if (!known) return;
    const embedded = embeddedArticle(id);
    if (embedded) { setArticle(embedded); return; }
    const controller = new AbortController();
    fetch(`/data/articles/${id}.json`, { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error('Article unavailable');
      return response.json();
    }).then((data: ArticleDocument) => { if (data.id !== id) throw new Error('Article mismatch'); setArticle(data); }).catch(error => { if (error.name !== 'AbortError') setFailed(true); });
    return () => controller.abort();
  }, [id, known]);
  if (!known) return <NotFound />;
  if (record && record.path !== requestedPath) return <Navigate replace to={record.path + search + hash} />;
  if (failed) return <section className="stt-archive"><h1>文章暫時無法載入</h1><p>請重新載入此頁，或返回專欄總覽。</p><button onClick={() => window.location.reload()}>重新載入</button><Link to="/columns">返回專欄總覽</Link></section>;
  if (!article || article.id !== id) return <div className="stt-archive" role="status">正在載入文章…</div>;
  return <ArticleContent article={article} />;
}
