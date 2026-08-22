import { useState, useMemo } from "react";
import {
  Monitor,
  Tablet,
  Smartphone,
  Moon,
  Sun,
  ExternalLink,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  Wifi,
  Battery,
  Mail,
} from "lucide-react";

const EmailPreview = ({ html, subject, to, fromName, senderEmail }) => {
  const [device, setDevice] = useState("desktop"); // 'desktop' | 'tablet' | 'mobile'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);

  const displayFrom = fromName
    ? `${fromName} <${senderEmail || "sender@gmail.com"}>`
    : senderEmail || "sender@gmail.com";

  // Generate sender avatar initials
  const initials = useMemo(() => {
    if (fromName) {
      return fromName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    if (senderEmail) {
      return senderEmail.slice(0, 2).toUpperCase();
    }
    return "ES";
  }, [fromName, senderEmail]);

  // Inject dark mode styles if dark mode is active
  const processedHtml = useMemo(() => {
    if (!html) return "<div style='font-family:sans-serif;padding:32px;color:#94a3b8;text-align:center;'>Enter HTML content to preview</div>";

    if (!isDarkMode) return html;

    // Dark mode simulation wrapper
    return `<!DOCTYPE html>
<html>
<head>
<style>
  body { background-color: #0f172a !important; color: #f8fafc !important; }
  .container { background-color: #1e293b !important; border-color: #334155 !important; color: #f8fafc !important; }
  .body, p, span, td, div { color: #cbd5e1 !important; }
  .header, .brand, .total, h1, h2, h3, strong { color: #ffffff !important; }
  .code-box { background: #0f172a !important; border-color: #475569 !important; color: #38bdf8 !important; }
  table { border-color: #334155 !important; }
  th { border-bottom-color: #475569 !important; color: #94a3b8 !important; }
  td { border-bottom-color: #334155 !important; }
  .info-list { background: #0f172a !important; color: #e2e8f0 !important; }
</style>
</head>
<body>
${html}
</body>
</html>`;
  }, [html, isDarkMode]);

  const handleOpenNewTab = () => {
    const blob = new Blob([processedHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  const handleCopyHtml = async () => {
    await navigator.clipboard.writeText(html || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full rounded-[28px] border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)] overflow-hidden transition-all">
      {/* Top Preview Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
        {/* Device Switcher */}
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1 shadow-inner">
          <button
            type="button"
            onClick={() => {
              setDevice("desktop");
              setScale(1);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              device === "desktop"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDevice("tablet");
              setScale(1);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              device === "tablet"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Tablet className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDevice("mobile");
              setScale(1);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              device === "mobile"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Simulator Toggle */}
          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            title={isDarkMode ? "Switch to Light Mode Preview" : "Switch to Dark Mode Preview"}
            className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition border ${
              isDarkMode
                ? "bg-slate-900 text-amber-300 border-slate-700 shadow-sm"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {isDarkMode ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5 text-amber-500" />}
            <span className="hidden md:inline">{isDarkMode ? "Dark" : "Light"}</span>
          </button>

          {/* Scale Toggle for Mobile/Tablet */}
          {device !== "desktop" && (
            <button
              type="button"
              onClick={() => setScale((prev) => (prev === 1 ? 0.85 : prev === 0.85 ? 0.75 : 1))}
              className="flex items-center gap-1 rounded-xl bg-white border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              title="Change Zoom Scale"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{Math.round(scale * 100)}%</span>
            </button>
          )}

          {/* Copy HTML Button */}
          <button
            type="button"
            onClick={handleCopyHtml}
            className="flex items-center gap-1 rounded-xl bg-white border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            title="Copy Raw HTML"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
          </button>

          {/* Open In New Tab */}
          <button
            type="button"
            onClick={handleOpenNewTab}
            className="flex items-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition shadow-sm"
            title="Open in new window"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Popout</span>
          </button>
        </div>
      </div>

      {/* Simulated Email Client Viewport */}
      <div
        className={`flex-1 p-4 sm:p-6 flex items-center justify-center overflow-auto transition-colors duration-300 min-h-[460px] ${
          isDarkMode ? "bg-slate-950" : "bg-gradient-to-b from-slate-100/80 to-slate-200/50"
        }`}
      >
        {/* DESKTOP VIEWPORT */}
        {device === "desktop" && (
          <div className="w-full h-full min-h-[460px] flex flex-col rounded-2xl border border-slate-200/90 bg-white shadow-xl overflow-hidden transition-all duration-300">
            {/* macOS Window Titlebar */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-2.5 select-none">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500/80 shadow-inner" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80 shadow-inner" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80 shadow-inner" />
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>Inbox — Mail</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Email Message Header */}
            <div className="border-b border-slate-100 bg-white p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                  {subject || "(No subject)"}
                </h3>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-500">
                  Inbox
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 font-display text-xs font-bold text-white shadow-sm">
                    {initials}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{displayFrom}</p>
                    <p className="text-[11px] text-slate-500">
                      To: <span className="text-slate-700 font-medium">{to || "recipient@example.com"}</span>
                    </p>
                  </div>
                </div>
                <div className="text-[11px] text-slate-400">
                  {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            </div>

            {/* Rendered Email Body iframe */}
            <div className="flex-1 bg-white">
              <iframe
                title="Email Preview"
                srcDoc={processedHtml}
                className="w-full h-full min-h-[380px] border-0"
              />
            </div>
          </div>
        )}

        {/* TABLET VIEWPORT */}
        {device === "tablet" && (
          <div
            style={{ transform: `scale(${scale})`, transformOrigin: "center top" }}
            className="w-full max-w-[640px] h-[580px] flex flex-col rounded-[32px] border-[10px] border-slate-900 bg-white shadow-2xl overflow-hidden transition-all duration-300"
          >
            {/* Tablet Top Bezel Camera */}
            <div className="flex items-center justify-center bg-slate-900 py-1">
              <span className="h-2 w-2 rounded-full bg-slate-700" />
            </div>

            {/* Email Header */}
            <div className="border-b border-slate-100 bg-slate-50/70 p-3 text-xs">
              <p className="font-bold text-slate-900 truncate">{subject || "(No subject)"}</p>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">From: {displayFrom}</p>
            </div>

            {/* Body */}
            <div className="flex-1 bg-white">
              <iframe
                title="Tablet Email Preview"
                srcDoc={processedHtml}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* MOBILE (iPhone 16 Pro) VIEWPORT */}
        {device === "mobile" && (
          <div
            style={{ transform: `scale(${scale})`, transformOrigin: "center top" }}
            className="relative w-[375px] h-[640px] flex flex-col rounded-[48px] border-[12px] border-slate-900 bg-white shadow-[0_25px_70px_rgba(0,0,0,0.35)] overflow-hidden transition-all duration-300 ring-1 ring-white/20"
          >
            {/* Status Bar with Dynamic Island */}
            <div className="relative flex items-center justify-between bg-white px-7 pt-3 pb-1 select-none z-20">
              <span className="text-xs font-bold text-slate-900 tracking-tight">9:41</span>

              {/* Dynamic Island Pill */}
              <div className="absolute left-1/2 -translate-x-1/2 top-2.5 h-6 w-24 rounded-full bg-slate-950 flex items-center justify-end px-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-800" />
              </div>

              <div className="flex items-center gap-1.5 text-slate-900">
                <Wifi className="h-3 w-3 stroke-[2.5]" />
                <Battery className="h-3.5 w-3.5 stroke-[2.5]" />
              </div>
            </div>

            {/* Mobile Mail Client Header */}
            <div className="border-b border-slate-100 bg-white px-4 py-2 space-y-1 z-10">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-900 truncate">{displayFrom}</p>
                <span className="text-[10px] text-slate-400">9:41 AM</span>
              </div>
              <h4 className="text-xs font-semibold text-slate-800 truncate">
                {subject || "(No subject)"}
              </h4>
              <p className="text-[10px] text-slate-400 truncate">
                To: {to || "recipient@example.com"}
              </p>
            </div>

            {/* Rendered Email Body */}
            <div className="flex-1 bg-white overflow-hidden">
              <iframe
                title="Mobile Email Preview"
                srcDoc={processedHtml}
                className="w-full h-full border-0"
              />
            </div>

            {/* Home Indicator Bar */}
            <div className="flex items-center justify-center bg-white py-1.5 select-none">
              <div className="h-1 w-32 rounded-full bg-slate-900/80" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailPreview;
