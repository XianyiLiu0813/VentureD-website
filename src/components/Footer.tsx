"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      className="text-white"
      style={{ background: "linear-gradient(180deg, #1a1740 0%, #0f0e2a 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="bg-white rounded-lg px-3 py-1.5 inline-block">
              <img src="/images/logo-transparent.png" alt="VentureD" className="h-7 w-auto object-contain" />
            </div>
            <div className="mt-4 leading-tight">
              <div className="font-black text-sm tracking-tight text-gray-400">公益创新赛事</div>
            </div>
            <p className="text-gray-500 text-xs mt-3 italic" style={{ fontFamily: "var(--font-dancing), cursive" }}>
              Innovation for Everyone
            </p>
            <div
              className="mt-5 inline-flex items-end rounded-2xl overflow-hidden"
              style={{ width: "52px", height: "66px", background: "rgba(255,255,255,0.92)" }}
            >
              <img src="/images/mascot/mascot-boba.png" alt="D-Dog" className="w-full h-full object-contain" style={{ filter: "brightness(1.15)" }} />
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
              {t("快速导航", "Quick Links")}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li><Link href="/events" className="hover:text-white transition-colors">{t("活动", "Events")}</Link></li>
              <li><Link href="/impact" className="hover:text-white transition-colors">{t("成果", "Impact")}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{t("合作", "Partners")}</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">{t("关于我们", "About")}</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
              {t("资源", "Resources")}
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li><Link href="/contact" className="hover:text-white transition-colors">{t("企业合作", "Corporate Partnership")}</Link></li>
              <li><Link href="/events/shanghai-2026/register" className="hover:text-white transition-colors">{t("报名上海站", "Register")}</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">{t("隐私说明", "Privacy")}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
              {t("联系我们", "Contact Us")}
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-gray-500 shrink-0 mt-0.5">✉</span>
                <a href="mailto:zishenliu@gmail.com" className="hover:text-white transition-colors break-all">
                  zishenliu@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#07c160] shrink-0 mt-0.5">微</span>
                <span className="text-gray-400">{t("公众号 / 视频号", "WeChat Official")}：<br />VentureDHackathon</span>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
              {t("关注我们", "Follow Us")}
            </h4>
            <div className="flex flex-col gap-3">
              {/* WeChat with QR popup */}
              <div className="relative group inline-flex items-center gap-2">
                <button
                  aria-label="WeChat"
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[11px] font-bold text-gray-300 hover:border-[#07c160] hover:text-[#07c160] transition-colors shrink-0"
                >
                  微
                </button>
                <span className="text-xs text-gray-500">WeChat</span>
                <div className="absolute bottom-10 left-0 hidden group-hover:block z-20">
                  <div className="bg-white rounded-2xl p-3 shadow-xl border border-gray-100 flex flex-col items-center gap-2">
                    <img src="/images/qr-wechat.jpg" alt="WeChat QR" className="w-28 h-28 rounded-xl object-contain" />
                    <p className="text-[10px] text-gray-400 whitespace-nowrap">VentureDHackathon</p>
                  </div>
                  <div className="w-3 h-3 bg-white border-r border-b border-gray-100 rotate-45 ml-4 -mt-1.5" />
                </div>
              </div>
              {/* 小红书 */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[11px] font-bold shrink-0"
                  style={{ color: "#ff2442", borderColor: "rgba(255,36,66,0.35)" }}>
                  红
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-300">Venture D</span>
                  <span className="text-[10px] text-gray-500">小红书 · 49963026652</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-500">
            © 2026 VentureD Hackathon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
