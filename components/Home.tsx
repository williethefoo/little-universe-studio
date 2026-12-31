'use client';
import { useState, FormEvent } from 'react';
import Glow from './Glow';
import { services, Service, Locale, t } from '@/content/data';
import { LINE, lineMessageUrl } from '@/config/site';

const post = (url: string, body: object) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(r => { if (!r.ok) throw new Error(); return r.json(); });

export default function Home({ locale }: { locale: Locale }) {
  const T = (zh: string, en: string) => t(locale, zh, en);
  const [brief, setBrief] = useState<string | null>(null);
  const [interest, setInterest] = useState<{ service: string; interestId: string } | null>(null);
  const [msg, setMsg] = useState('');
  const [ref, setRef] = useState('');
  const [submissionId, setSubmissionId] = useState('');

  const openBrief = (id: string) => { setBrief(id); setRef(''); setMsg(''); setSubmissionId(crypto.randomUUID()); };
  const fail = () => setMsg(T('送出失敗，請再試一次或透過 LINE 聯絡。', 'Not sent. Try again or message us on LINE.'));
  const visitor = () => {
    try { const v = localStorage.getItem('vid') ?? crypto.randomUUID(); localStorage.setItem('vid', v); return v; }
    catch { return 'anonymous'; }
  };
  const base = () => ({ locale, visitorId: visitor() });

  async function showInterest(service: string) {
    const interestId = crypto.randomUUID(); setMsg('');
    try { await post('/api/interest', { ...base(), service, interestId, event: 'click' }); setInterest({ service, interestId }); }
    catch { fail(); }
  }
  async function send(e: FormEvent<HTMLFormElement>, url: string, extra: object, done: (r: any) => void) {
    e.preventDefault(); setMsg('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try { done(await post(url, { ...base(), ...data, ...extra })); } catch { fail(); }
  }
  const card = (s: Service) => (
    <article className="card" key={s.id} style={{ borderColor: s.color }}>
      <header><Glow src={`/images/${s.mascot}.svg`} color={s.color} size={72} /><h3>{s.name[locale]}</h3></header>
      {s.status === 'active' ? <>
        <p><b>NT${s.from.toLocaleString('en-US')} {T('起', 'and up')}</b></p>
        <p>{T(`${s.days} 個工作天，含 ${s.revisions} 次修改`, `${s.days} working days, ${s.revisions} revisions`)}</p>
        <button className="primary" onClick={() => openBrief(s.id)}>{T('填寫委託', 'Start a Brief')}</button>
      </> : <>
        <p><span className="badge">{T('即將推出', 'Coming Soon')}</span></p>
        <button onClick={() => showInterest(s.id)}>{T('許願通知', 'Show Interest')}</button>
      </>}
    </article>
  );
  const other = locale === 'en' ? 'zh-TW' : 'en';

  return (<>
    <nav>
      <a className="logo" href={`/${locale}`}><Glow src="/images/logo-mark.svg" color="#ff8a6b" rim="#3fe0e8" size={48} />小宇宙</a>
      <a href="#services">{T('服務', 'Services')}</a><a href="#portfolio">{T('作品', 'Portfolio')}</a>
      <a href={`/${other}`} hrefLang={other}>{locale === 'en' ? '繁中' : 'EN'}</a>
    </nav>
    <main>
      <section className="hero">
        <div>
          <h1>探索你的設計小宇宙<br />Crafting Your Visual Universe</h1>
          <p>{T('海報、社群橫幅與 LINE 貼圖的小型雙語設計委託。', 'Small-batch posters, social banners and LINE stickers, in English or Chinese.')}</p>
          <button className="primary" onClick={() => openBrief('posters')}>{T('開始委託', 'Start a Brief')}</button>
        </div>
        <Glow src="/images/01.svg" color="#ffb84d" size={300} alt={T('小晴', 'Sunny')} />
      </section>
      <h2 id="services">{T('服務項目', 'Our Services')}</h2>
      <div className="grid">{services.map(card)}</div>
      <h2 id="portfolio">{T('作品展覽', 'Portfolio')}</h2>
      <div className="grid">{services.map(s => (
        <figure className="card" key={s.id}><div className="ph">{T('作品圖待上傳', 'Preview to come')}</div>
          <figcaption>{s.name[locale]} <span className="badge">{T('概念作品', 'Concept')}</span></figcaption></figure>
      ))}</div>
      {msg && !brief && !interest && <p role="alert">{msg}</p>}
      <footer><Glow src="/images/06.svg" color="#7c5cff" rim="#ffb84d" size={96} />
        <p>{T('作品僅供預覽，完稿經 Google Drive 交付。', 'Previews only. Final files are delivered by Google Drive.')}</p></footer>
    </main>
    <div className="bar"><a className="line" href={LINE.addFriendUrl}>{T('LINE 諮詢', 'LINE us')}</a>
      <button className="primary" onClick={() => openBrief('posters')}>{T('填寫委託', 'Start a Brief')}</button></div>

    {(brief || interest) && <div className="drawer" role="dialog" aria-modal="true">
      <button onClick={() => { setBrief(null); setInterest(null); setMsg(''); }}>{T('關閉', 'Close')}</button>
      {brief && (ref ? <>
        <p>{T('已收到，編號', 'Received. Your reference is')} <b>{ref}</b></p>
        <a className="line" href={lineMessageUrl(T(`您好，我的委託編號是 ${ref}`, `Hi, my brief reference is ${ref}`))}>{T('用 LINE 傳送', 'Send on LINE')}</a>
      </> : <form onSubmit={e => send(e, '/api/brief', { submissionId }, r => setRef(r.ref))}>
        <label>{T('服務', 'Service')}<select name="service" defaultValue={brief}>{services.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.id}>{s.name[locale]}</option>)}</select></label>
        <label>{T('需求說明', 'What do you need?')}<textarea name="goal" required maxLength={2000} /></label>
        <label>{T('稱呼', 'Name')}<input name="name" required maxLength={80} /></label>
        <label>{T('LINE ID 或 Email', 'LINE ID or email')}<input name="contact" required maxLength={120} /></label>
        <label><input type="checkbox" name="consent" required /> {T('同意以上資料用於回覆本次委託', 'Use these details to reply to my brief')}</label>
        <input name="website" className="trap" tabIndex={-1} autoComplete="off" />
        <button className="primary">{T('送出委託', 'Send brief')}</button>
      </form>)}
      {interest && <form onSubmit={e => send(e, '/api/interest', { ...interest, event: 'contact' }, () => setInterest(null))}>
        <p>{T('已記下你的許願！想收到通知嗎？（選填）', 'Noted. Want to hear when it opens? (optional)')}</p>
        <label>{T('LINE ID 或 Email', 'LINE ID or email')}<input name="contact" required maxLength={120} /></label>
        <label><input type="checkbox" name="consent" required /> {T('同意以此聯絡我', 'You may contact me')}</label>
        <button className="primary">{T('通知我', 'Notify me')}</button>
      </form>}
      {msg && <p role="alert">{msg}</p>}
    </div>}
  </>);
}
