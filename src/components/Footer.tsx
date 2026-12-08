import { Link as RouterLink } from 'react-router';
import Link from './LocaleLink';
import { ChevronUp, Globe } from 'lucide-react';
import { HTML_LANG, localePath, useLocale, useT, type Translate } from '../i18n';

const getFooterLinks = (t: Translate) => [
  { to: "/services/content-planning", label: t("Content Planning", "内容策划") },
  { to: "/services/video-production", label: t("Video Production & Shooting", "视频拍摄与制作") },
  { to: "/services/social-media-management", label: t("Social Media Management", "社交媒体管理") },
  { to: "/services/facebook-instagram-ads", label: t("Meta Ads Management", "Meta 广告代投") },
  { to: "/services/google-ads", label: t("Google Ads Management", "Google 广告代投") },
  { to: "/services/xhs-influencer-marketing", label: t("XHS Influencer Marketing", "小红书网红营销") },
  { to: "/services/website-creation", label: t("Website Creation & Design", "网站设计与制作") },
  { to: "/services/funnel-optimization", label: t("Sales Funnel Optimization", "销售漏斗优化") },
  { to: "/case-studies", label: t("Case Studies", "客户案例") },
  { to: "/guides", label: t("Guides", "营销指南") },
  { to: "/about", label: t("About", "关于我们") },
  { to: "/service-areas", label: t("Service Areas", "服务范围") },
];

const Footer = () => {
  const t = useT();
  // Cross-link every page to every page in the other language (labelled in that
  // language) so the zh pages inherit internal links from the indexed EN pages.
  const otherLocale = useLocale() === 'zh' ? 'en' : 'zh';
  const otherLinks = getFooterLinks((en, zh) => (otherLocale === 'zh' ? zh : en));
  const links = getFooterLinks(t);
  const serviceLinks = links.filter((l) => l.to.startsWith('/services/'));
  const companyLinks = links.filter((l) => !l.to.startsWith('/services/'));
  return (
    <footer className="bg-surface-container-lowest w-full py-12 md:py-14 px-6 md:px-8 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-8">
          <div className="col-span-2 md:col-span-4 flex flex-col items-start gap-4">
            <span className="text-2xl font-black tracking-tighter gold-gradient uppercase">BeamDots Media</span>
            <p className="max-w-xs text-sm leading-relaxed text-on-surface-variant">
              {t("Digital marketing agency in Petaling Jaya, helping Malaysian SMEs turn content and ads into enquiries and sales.", "八打灵再也的数码营销公司，帮马来西亚中小企业把内容和广告转化成询问和生意。")}
            </p>
            <div className="text-[0.65rem] font-sans font-bold leading-relaxed tracking-widest text-on-surface-variant opacity-60">
              {t("© 2026 BEAMDOTS MEDIA. ALL RIGHTS RESERVED.", "© 2026 BeamDots Media 版权所有")}
            </div>
          </div>
          {[
            { heading: t("Services", "服务"), links: serviceLinks, span: "col-span-2 md:col-span-5", cols: "grid-cols-2" },
            { heading: t("Company", "公司"), links: companyLinks, span: "col-span-2 md:col-span-2", cols: "grid-cols-2 md:grid-cols-1" },
          ].map((col) => (
            <nav key={col.heading} aria-label={col.heading} className={col.span}>
              <p className="text-primary font-bold uppercase tracking-widest text-[0.65rem] mb-4">{col.heading}</p>
              <ul className={`grid ${col.cols} gap-x-6 gap-y-2.5 text-sm text-on-surface-variant`}>
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-primary transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="hidden md:flex md:col-span-1 justify-end items-start">
            <button
              type="button"
              aria-label={t("Back to top", "回到顶部")}
              className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary hover:scale-110 transition-all cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          </div>
        </div>
        <nav
          aria-label={otherLocale === 'zh' ? '中文版' : 'English version'}
          lang={HTML_LANG[otherLocale]}
          className="flex flex-col md:flex-row items-start md:items-baseline gap-3 md:gap-4 pt-6 border-t border-outline-variant/10"
        >
          <RouterLink to={localePath('/', otherLocale)} hrefLang={HTML_LANG[otherLocale]} className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-primary/30 text-primary font-bold text-[0.65rem] tracking-widest hover:bg-primary/10 transition-colors">
            <Globe className="w-3 h-3" aria-hidden="true" />
            {otherLocale === 'zh' ? '中文版' : 'ENGLISH'}
          </RouterLink>
          <ul className="flex flex-wrap justify-start gap-y-1 text-[0.7rem] leading-relaxed text-on-surface-variant/45">
            {otherLinks.map((link) => (
              <li key={link.to} className="not-first:before:content-['·'] not-first:before:mx-2 not-first:before:opacity-60">
                <RouterLink to={localePath(link.to, otherLocale)} hrefLang={HTML_LANG[otherLocale]} className="hover:text-primary transition-colors">{link.label}</RouterLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
