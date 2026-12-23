'use client';

import { useState } from "react";
import socialData from "../../data/social.json";

const channels = [
  ["LinkedIn", "Professional profile, research commentary and career updates", "https://www.linkedin.com/in/mohammad-amin-saleh-ahmadi-681a10a7/"],
  ["Telegram · Disasters Engineering", "Curated disaster-engineering knowledge channel", "https://t.me/disaster_engineering"],
  ["Telegram · Rehabilitation", "Rehabilitation and recovery knowledge channel", "https://t.me/rehabillation"],
  ["Instagram · Disasters Engineering", "Visual science communication and updates", "https://www.instagram.com/disasters.engineering/"],
  ["Instagram · M.A.S.A.QC", "Separate quality-control professional channel", "https://www.instagram.com/m.a.s.a.qc/"],
  ["YouTube", "Video and educational content", "https://www.youtube.com/@mohammad.amin.saleh.ahmadi"],
  ["TikTok", "Short-form science communication", "https://www.tiktok.com/@Disasters_Engineering"],
  ["Mastodon", "Federated professional and science updates", "https://techhub.social/@Disasters"],
  ["Bluesky", "Connected through Metricool; public science and disaster-risk updates", "https://bsky.app/profile/disasters-engineer.bsky.social"],
  ["Substack", "Long-form writing and research commentary", "https://substack.com/profile/121726981"],
  ["ResearchGate", "Research profile and scholarly outputs", "https://www.researchgate.net/profile/Mohammad_Amin_Saleh_Ahmadi"],
  ["Academia.edu", "Academic profile and shared research", "https://tehran.academia.edu/aminsalehahmadiutacir"],
  ["SlideShare", "Presentations and technical material", "https://es.slideshare.net/aminsalehahmadi"]
];

const stages = [
  ["01", "Source connection", "Official APIs, account-authorised exports, or user-supplied public links."],
  ["02", "Secure intake", "Private archive handling, file inventory, malware-aware processing and access controls."],
  ["03", "Extraction & normalisation", "Platform, author, publication date, canonical URL, text, media metadata and source provenance."],
  ["04", "Classification", "Multi-hazard DRR, climate risk, resilience, GIS/EO, systems thinking, research, training and professional themes."],
  ["05", "Privacy & editorial review", "Separate private records; exclude messages, contact lists and sensitive personal data from public publishing."],
  ["06", "Approval & publication", "Human approval before public display; retain original-source links and correction/removal workflow."]
];

export default function SocialIntelligencePage() {
  const [fa, setFa] = useState(false);
  const t = (en, farsi) => fa ? farsi : en;
  return (
    <main className={fa ? "si-page fa" : "si-page"} dir={fa ? "rtl" : "ltr"}>
      <div className="si-top"><span>MHRP · SOCIAL INTELLIGENCE</span><button onClick={() => setFa(!fa)}>{fa ? "EN" : "FA"} ↗</button></div>
      <header className="si-hero">
        <a className="si-back" href="../">← {t("Back to MHRP", "بازگشت به MHRP")}</a>
        <div className="si-kicker">{t("PERSONAL KNOWLEDGE GRAPH · AUTHORISED CONTENT ONLY", "گراف دانش حرفه‌ای · فقط محتوای مجاز")}</div>
        <h1>{t("A structured view of your professional research voice.", "نمایی ساختاریافته از محتوای علمی و حرفه‌ای شما.")}</h1>
        <p>{t("A governed repository for discovering, classifying and connecting your public professional content with the MHRP knowledge domains.", "مخزنی ضابطه‌مند برای کشف، دسته‌بندی و پیوند محتوای حرفه‌ای و عمومی شما با حوزه‌های دانشی MHRP.")}</p>
        <div className="si-status"><span className="si-dot"></span><div><b>{t("Current status: archive request pending", "وضعیت فعلی: درخواست آرشیو در انتظار")}</b><small>{t("LinkedIn archive requested on 23 December 2026. No archive has been imported yet.", "درخواست آرشیو لینکدین در ۲۳ دسامبر ۲۰۲۶ ثبت شده است. هنوز آرشیوی وارد نشده است.")}</small></div></div>
      <div className="si-wrap"><a className="si-channel" href="https://mhrp-beta.vercel.app/linkedin/" target="_blank" rel="noreferrer"><span><b>Open secure LinkedIn dashboard</b><small>OAuth connection, profile and approved organisation data · hosted on Vercel</small></span><i>↗</i></a></div>
      </header>

      <section className="si-wrap">
        <div className="si-section-title"><span>01 / {t("INTEGRATION STATUS", "وضعیت اتصال")}</span><h2>{t("What is connected today", "وضعیت واقعی اتصال‌ها")}</h2></div>
        <div className="si-grid si-state-grid">
          <article className="si-card"><span className="si-label">{t("LinkedIn API", "رابط رسمی لینکدین")}</span><strong className="si-state pending">{t("Not active", "فعال نیست")}</strong><p>{t("The secure OAuth backend has been added to the MHRP repository, but LinkedIn credentials, redirect registration and approved scopes are not yet configured. Buffer is connected to LinkedIn; it returned one published post. This is a Buffer data connection, not LinkedIn OAuth/API access.", "اپلیکیشن توسعه‌دهنده ایجاد شده، اما نشانی بازگشت OAuth و مجوزهای تأییدشده پیکربندی نشده‌اند. دسترسی خودکار به پست‌ها فعال نیست.")}</p></article>
          <article className="si-card"><span className="si-label">{t("LinkedIn data archive", "آرشیو داده‌های لینکدین")}</span><strong className="si-state pending">{t("Request pending", "در انتظار آماده‌سازی")}</strong><p>{t("The larger archive request is pending with LinkedIn. Import starts only after you download and upload the ZIP here.", "درخواست آرشیو کامل نزد لینکدین در انتظار است. ورود اطلاعات فقط پس از دانلود و بارگذاری فایل ZIP انجام می‌شود.")}</p></article>
          <article className="si-card"><span className="si-label">{t("Existing social snapshot", "نمونه محتوای موجود")}</span><strong className="si-state ready">{t("4 channels · 1 post", "۴ کانال · ۱ پست")}</strong><p>{t("Buffer confirms three connected channels: LinkedIn, Mastodon and Substack. One published LinkedIn post was returned; drafts are excluded. Metricool also identifies the connected Bluesky account, but its available connector actions expose analytics and scheduled/library content rather than historical published-post retrieval.", "یک نمونه پست لینکدین که از طریق حساب متصل Buffer در دسترس بوده، در صفحه اصلی MHRP نمایش داده می‌شود. این جریان زنده نیست.")}</p></article>
        </div>

        <div className="si-section-title"><span>02 / {t("DATA GOVERNANCE", "حاکمیت داده")}</span><h2>{t("A safe pipeline from archive to knowledge", "مسیر امن از آرشیو تا دانش")}</h2><p>{t("The repository separates private account records from content that may be considered for public knowledge sharing.", "مخزن، سوابق خصوصی حساب را از محتوایی که می‌تواند برای اشتراک عمومی دانش بررسی شود جدا می‌کند.")}</p></div>
        <div className="si-stage-grid">{stages.map(([n, title, detail]) => <article className="si-stage" key={n}><span>{n}</span><h3>{t(title, ["منبع و مجوز اتصال","دریافت امن","استخراج و یکسان‌سازی","طبقه‌بندی موضوعی","بازبینی حریم خصوصی و علمی","تأیید و انتشار"][Number(n)-1])}</h3><p>{t(detail, ["API رسمی، خروجی مجاز حساب یا پیوندهای عمومی ارائه‌شده توسط مالک حساب.","نگهداری خصوصی آرشیو، فهرست‌برداری فایل‌ها و کنترل دسترسی.","ثبت پلتفرم، نویسنده، تاریخ انتشار، نشانی اصلی، متن و فراداده رسانه.","موضوعاتی مانند کاهش خطر چندمخاطره‌ای، تغییر اقلیم، تاب‌آوری، GIS/سنجش‌ازدور و پژوهش.","جداسازی سوابق خصوصی؛ حذف پیام‌ها، فهرست مخاطبان و داده‌های حساس از انتشار عمومی.","تأیید انسانی پیش از نمایش عمومی، همراه با منبع اصلی و امکان اصلاح یا حذف."][Number(n)-1])}</p></article>)}</div>

        <div className="si-section-title"><span>03 / {t("CONNECTED SOCIAL CONTENT", "محتوای شبکه‌های متصل")}</span><h2>{t("Published content retrieved from connected accounts", "محتوای منتشرشده دریافت‌شده از حساب‌های متصل")}</h2><p>{t("Only posts returned with published status are shown here. Drafts, private messages, contacts and unpublished material are not included.", "فقط پست‌هایی نمایش داده می‌شوند که وضعیت انتشار آن‌ها از اتصال رسمی تأیید شده است. پیش‌نویس‌ها، پیام‌های خصوصی، مخاطبان و محتوای منتشرنشده وارد این بخش نمی‌شوند.")}</p></div>
        <div className="si-post-grid">{(socialData.items || []).map((item) => <article className="si-post" key={item.id}><div className="si-post-meta"><b>{item.platform}</b><span>{new Date(item.publishedAt).toLocaleDateString()}</span></div><h3>{item.title}</h3><p>{item.summary}</p><div className="si-tags">{(item.topics || []).map((topic) => <span key={topic}>{topic}</span>)}</div><a href={item.url} target="_blank" rel="noreferrer">{t("Open original post", "مشاهده پست اصلی")} ↗</a><small>{item.verification}</small></article>)}{(!socialData.items || socialData.items.length === 0) && <article className="si-post"><p>{t("No published posts were returned by the connected providers during the latest inventory.", "در آخرین بررسی، محتوای منتشرشده‌ای از ارائه‌دهندگان متصل دریافت نشد.")}</p></article>}</div>

        <div className="si-section-title"><span>04 / {t("CONTENT TAXONOMY", "رده‌بندی محتوا")}</span><h2>{t("MHRP knowledge mapping", "نگاشت به حوزه‌های دانشی MHRP")}</h2></div>
        <div className="si-tags">{["Multi-hazard risk reduction","Disaster risk governance","Climate & compound extremes","Resilience & recovery","GIS & Earth observation","AI / ML & physics-informed learning","Systems thinking & foresight","Early warning & monitoring","Research & publications","Courses & professional development"].map(x => <span key={x}>{x}</span>)}</div>

        <div className="si-section-title"><span>05 / {t("CHANNEL DIRECTORY", "فهرست کانال‌ها")}</span><h2>{t("Your professional channels", "کانال‌های حرفه‌ای شما")}</h2><p>{t("Buffer: LinkedIn, Mastodon and Substack are connected. Metricool: Bluesky is connected for analytics. Only published content returned by the connectors is eligible for the public feed; drafts and private account data are excluded. The M.A.S.A.QC quality-control channel remains separate from MHRP disaster-risk content.", "این موارد پیوند منابع هستند و به معنی اتصال API احرازشده نیستند. کانال کنترل کیفیت M.A.S.A.QC مستقل از محتوای کاهش خطر MHRP باقی می‌ماند.")}</p></div>
        <div className="si-channel-grid">{channels.map(([name, description, url]) => <a className="si-channel" href={url} target="_blank" rel="noreferrer" key={name}><span><b>{name}</b><small>{description}</small></span><i>↗</i></a>)}</div>

        <section className="si-next">
          <div><span className="si-kicker">{t("NEXT ACTION", "اقدام بعدی")}</span><h2>{t("Import the LinkedIn archive when it is ready.", "پس از آماده‌شدن آرشیو لینکدین، آن را وارد کنید.")}</h2><p>{t("Download the ZIP from LinkedIn's Data privacy → Download your data page, then upload it in this conversation. The archive will be inventoried first; nothing will be published without your review.", "فایل ZIP را از مسیر Data privacy → Download your data در لینکدین دریافت و در همین گفت‌وگو بارگذاری کنید. ابتدا فهرست فایل‌ها بررسی می‌شود و بدون بازبینی شما هیچ محتوایی منتشر نخواهد شد.")}</p></div>
          <a href="https://www.linkedin.com/mypreferences/d/download-my-data" target="_blank" rel="noreferrer">{t("Open LinkedIn data export", "بازکردن صفحه دریافت آرشیو")} ↗</a>
        </section>
        <footer className="si-footer"><a href="../">{t("MHRP home", "صفحه اصلی MHRP")}</a><a href="../privacy/">{t("Privacy policy", "سیاست حریم خصوصی")}</a><a href="https://github.com/m-amin-saleh-ahmadi/MHRP" target="_blank" rel="noreferrer">GitHub ↗</a><small>© {new Date().getFullYear()} MHRP · {t("Independent knowledge platform", "پلتفرم مستقل دانش")}</small></footer>
      </section>
    </main>
  );
}
