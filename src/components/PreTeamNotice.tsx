"use client";
import { useLanguage } from "@/context/LanguageContext";

// Online teams are only a pre-registration; the roster handed in on-site is final.
export default function PreTeamNotice() {
  const { t } = useLanguage();
  return (
    <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-left">
      <p className="text-sm font-black text-amber-900">{t("预组队说明", "Pre-teaming only")}</p>
      <p className="text-xs text-amber-800/90 mt-1 leading-relaxed">
        {t(
          "这里是线上预组队，方便大家提前认识、找到队友。最终参赛队伍以活动现场提交的名单为准。",
          "Teams formed here are a pre-match to help you meet people early. Final teams are whatever roster you hand in on-site at the event."
        )}
      </p>
    </div>
  );
}
