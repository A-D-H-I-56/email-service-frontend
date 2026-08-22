import { useState, useEffect, useMemo } from "react";
import {
  useUser,
  useAuth,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/clerk-react";
import {
  Send,
  Key,
  Code2,
  Eye,
  History,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import Textarea from "../components/Textarea.jsx";
import EmailPreview from "../components/EmailPreview.jsx";
import CodeSnippetGenerator from "../components/CodeSnippetGenerator.jsx";
import CredentialsModal from "../components/CredentialsModal.jsx";
import HistoryLog from "../components/HistoryLog.jsx";
import { emailTemplates } from "../data/emailTemplates.js";
import { sendEmail, fetchUserConfig, fetchEmailLogs } from "../services/api.js";

const Home = () => {
  // Clerk authentication state
  const { isSignedIn, user } = useUser?.() || { isSignedIn: false, user: null };
  const { getToken } = useAuth?.() || { getToken: async () => null };

  // Credentials State (Stored in localStorage or loaded from MongoDB)
  const [authConfig, setAuthConfig] = useState(() => {
    try {
      const saved = localStorage.getItem("byoc_email_auth");
      return saved ? JSON.parse(saved) : { type: "app_password", user: "", pass: "" };
    } catch {
      return { type: "app_password", user: "", pass: "" };
    }
  });

  const [savedUserConfig, setSavedUserConfig] = useState(null);
  const [isCredsModalOpen, setIsCredsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("preview"); // 'preview' | 'code' | 'history'
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Form Data State
  const [formData, setFormData] = useState({
    to: "",
    recipientName: "",
    subject: emailTemplates[0].subject,
    htmlContent: emailTemplates[0].html,
    text: emailTemplates[0].text,
    fromName: "",
    cc: "",
    bcc: "",
    replyTo: "",
  });

  const [selectedTemplateId, setSelectedTemplateId] = useState(emailTemplates[0].id);
  const [status, setStatus] = useState({ type: "idle", message: "", latencyMs: null });
  const [logs, setLogs] = useState([]);
  const [clerkToken, setClerkToken] = useState(null);

  // Sync token and user config from MongoDB when signed in
  useEffect(() => {
    const syncUser = async () => {
      if (isSignedIn) {
        try {
          const token = await getToken();
          setClerkToken(token);
          if (token) {
            const config = await fetchUserConfig(token);
            if (config) {
              setSavedUserConfig(config);
              if (config.emailUser) {
                setAuthConfig((prev) => ({
                  ...prev,
                  user: config.emailUser,
                  type: config.authType,
                  defaultSenderName: config.defaultSenderName,
                }));
              }
            }
            const remoteLogs = await fetchEmailLogs(token);
            if (remoteLogs?.length) setLogs(remoteLogs);
          }
        } catch (e) {
          console.warn("Could not sync with MongoDB user config:", e);
        }
      }
    };
    syncUser();
  }, [isSignedIn, getToken]);

  const handleSaveAuthConfig = (newConfig) => {
    setAuthConfig(newConfig);
    try {
      localStorage.setItem("byoc_email_auth", JSON.stringify(newConfig));
    } catch (e) {}
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTemplateChange = (e) => {
    const templateId = e.target.value;
    setSelectedTemplateId(templateId);
    const tmpl = emailTemplates.find((t) => t.id === templateId);
    if (tmpl) {
      setFormData((prev) => ({
        ...prev,
        subject: tmpl.subject,
        htmlContent: tmpl.html,
        text: tmpl.text,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "idle", message: "", latencyMs: null });

    if (!formData.to.trim()) {
      setStatus({ type: "error", message: "Please enter a recipient email address." });
      return;
    }

    const hasCreds = authConfig.user && (authConfig.pass || authConfig.refreshToken || savedUserConfig?.hasSavedCredentials);
    if (!hasCreds && !isSignedIn) {
      setIsCredsModalOpen(true);
      setStatus({ type: "error", message: "Please configure your sender credentials first." });
      return;
    }

    try {
      setStatus({ type: "loading", message: "Dispatching email..." });

      const token = isSignedIn ? await getToken() : null;

      const payload = {
        auth: authConfig?.user ? authConfig : undefined,
        message: {
          to: formData.to.trim(),
          subject: formData.subject.trim(),
          html: formData.htmlContent.trim(),
          text: formData.text?.trim() || undefined,
          fromName: formData.fromName?.trim() || authConfig.defaultSenderName || undefined,
          cc: formData.cc?.trim() || undefined,
          bcc: formData.bcc?.trim() || undefined,
          replyTo: formData.replyTo?.trim() || undefined,
          variables: {
            name: formData.recipientName?.trim() || (formData.to ? formData.to.split("@")[0] : "there"),
          },
        },
        token,
      };

      const result = await sendEmail(payload);

      setStatus({
        type: "success",
        message: `Email delivered successfully in ${result.latencyMs || 0}ms!`,
        latencyMs: result.latencyMs,
      });

      // Add to local activity log
      const newLog = {
        recipient: formData.to,
        subject: formData.subject,
        status: "sent",
        latencyMs: result.latencyMs,
        createdAt: new Date().toISOString(),
      };
      setLogs((prev) => [newLog, ...prev]);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Failed to send email. Check credentials and recipient.",
      });

      const failedLog = {
        recipient: formData.to,
        subject: formData.subject,
        status: "failed",
        error: err.message,
        createdAt: new Date().toISOString(),
      };
      setLogs((prev) => [failedLog, ...prev]);
    }
  };

  const hasCredentialsConfigured = !!(authConfig.user && (authConfig.pass || authConfig.refreshToken || savedUserConfig?.hasSavedCredentials));

  return (
    <div className="min-h-screen bg-[#f7f5f0] text-slate-900 flex flex-col font-sans selection:bg-amber-200">
      {/* Background ambient glow */}
      <div className="pointer-events-none fixed -left-40 top-0 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="pointer-events-none fixed -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-3.5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-display text-sm font-bold shadow-md shadow-slate-900/10">
              ES
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-slate-900 text-base">
                  Email Service
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 tracking-wide uppercase">
                  Open Gateway
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Bring-Your-Own-Credentials Developer Studio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Credentials Configuration Button */}
            <button
              type="button"
              onClick={() => setIsCredsModalOpen(true)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition"
            >
              <Key className="h-3.5 w-3.5 text-amber-600" />
              <span>
                {hasCredentialsConfigured
                  ? authConfig.user || "Credentials Configured"
                  : "Setup Sender Credentials"}
              </span>
              <span
                className={`h-2 w-2 rounded-full ${
                  hasCredentialsConfigured ? "bg-emerald-500" : "bg-amber-400"
                }`}
              />
            </button>

            {/* Clerk User & Auth Actions */}
            {isSignedIn ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <UserButton afterSignOutUrl="/" />
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-slate-200">
                <SignInButton mode="modal" forceRedirectUrl="/" fallbackRedirectUrl="/">
                  <button className="rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition">
                    Sign in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal" forceRedirectUrl="/" fallbackRedirectUrl="/">
                  <button className="rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition shadow-sm">
                    Sign up
                  </button>
                </SignUpButton>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Studio Area */}
      <main className="flex-1 mx-auto max-w-7xl w-full p-4 sm:p-6 lg:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
          {/* Left Column: Email Composer */}
          <div className="rounded-[32px] border border-white/80 bg-white/90 p-6 sm:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900">
                  Compose Email
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Send using your own Gmail credentials with real-time feedback
                </p>
              </div>

              {/* Template Picker */}
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <select
                  value={selectedTemplateId}
                  onChange={handleTemplateChange}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none hover:bg-slate-100 transition cursor-pointer"
                >
                  <option value="" disabled>
                    Choose a Template
                  </option>
                  {emailTemplates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="Recipient Email"
                  name="to"
                  type="email"
                  required
                  value={formData.to}
                  onChange={handleChange}
                  placeholder="user@example.com"
                />

                <Input
                  label="Recipient Name"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleChange}
                  placeholder="e.g. Alex"
                />

                <Input
                  label="Sender Name"
                  name="fromName"
                  value={formData.fromName}
                  onChange={handleChange}
                  placeholder="e.g. Acme Team"
                />
              </div>

              <Input
                label="Subject Line"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject..."
              />

              <Textarea
                label="HTML Content"
                name="htmlContent"
                required
                rows={10}
                value={formData.htmlContent}
                onChange={handleChange}
                placeholder="<html><body>...</body></html>"
                className="font-mono text-xs"
              />

              {/* Collapsible Advanced Options (CC, BCC, Plaintext) */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced((prev) => !prev)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
                >
                  {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  {showAdvanced ? "Hide Advanced Fields" : "Show CC, BCC & Plain Text Fallback"}
                </button>

                {showAdvanced && (
                  <div className="mt-4 space-y-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 animate-fade-up">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        label="CC"
                        name="cc"
                        value={formData.cc}
                        onChange={handleChange}
                        placeholder="cc@example.com"
                      />
                      <Input
                        label="BCC"
                        name="bcc"
                        value={formData.bcc}
                        onChange={handleChange}
                        placeholder="bcc@example.com"
                      />
                    </div>
                    <Textarea
                      label="Plaintext Fallback"
                      name="text"
                      rows={3}
                      value={formData.text}
                      onChange={handleChange}
                      placeholder="Plain text fallback for clients without HTML support..."
                    />
                  </div>
                )}
              </div>

              {/* Status Alert Banner */}
              {status.message && (
                <div
                  className={`flex items-start gap-2.5 rounded-2xl p-4 text-xs font-medium ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : status.type === "loading"
                      ? "bg-slate-100 text-slate-700 border border-slate-200"
                      : "bg-rose-50 text-rose-800 border border-rose-200"
                  }`}
                >
                  {status.type === "success" && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  )}
                  {status.type === "loading" && (
                    <Loader2 className="h-4 w-4 text-slate-600 mt-0.5 animate-spin shrink-0" />
                  )}
                  {status.type === "error" && (
                    <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Action Toolbar */}
              <div className="flex items-center justify-between pt-2">
                <Button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="flex items-center gap-2"
                >
                  {status.type === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Dispatching...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Email
                    </>
                  )}
                </Button>

                {!hasCredentialsConfigured && (
                  <p className="text-[11px] text-amber-700 font-medium">
                    ⚠️ Setup credentials to send
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Studio Tools (Preview / Code / History) */}
          <div className="space-y-4">
            {/* Tab Controls */}
            <div className="flex items-center gap-2 rounded-2xl bg-white/80 border border-slate-200/80 p-1 shadow-sm backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setActiveTab("preview")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                  activeTab === "preview"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="h-3.5 w-3.5" /> Live Preview
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("code")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                  activeTab === "code"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Code2 className="h-3.5 w-3.5" /> API Code
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("history")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition ${
                  activeTab === "history"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <History className="h-3.5 w-3.5" /> Sent Logs ({logs.length})
              </button>
            </div>

            {/* Active Studio View */}
            <div className="min-h-[500px]">
              {activeTab === "preview" && (
                <EmailPreview
                  html={(formData.htmlContent || "").replace(
                    /\{\{?\s*name\s*\}?}/gi,
                    formData.recipientName?.trim() || (formData.to ? formData.to.split("@")[0] : "there")
                  )}
                  subject={(formData.subject || "").replace(
                    /\{\{?\s*name\s*\}?}/gi,
                    formData.recipientName?.trim() || (formData.to ? formData.to.split("@")[0] : "there")
                  )}
                  to={formData.to}
                  fromName={formData.fromName || authConfig.defaultSenderName}
                  senderEmail={authConfig.user}
                />
              )}

              {activeTab === "code" && (
                <CodeSnippetGenerator
                  formData={formData}
                  authConfig={authConfig}
                  apiKey={savedUserConfig?.apiKey}
                />
              )}

              {activeTab === "history" && (
                <HistoryLog
                  logs={logs}
                  onRefresh={async () => {
                    if (isSignedIn) {
                      const token = await getToken();
                      const remoteLogs = await fetchEmailLogs(token);
                      if (remoteLogs) setLogs(remoteLogs);
                    }
                  }}
                  onSelectLog={(log) => {
                    setFormData((prev) => ({
                      ...prev,
                      to: log.recipient || prev.to,
                      subject: log.subject || prev.subject,
                    }));
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Sender Credentials Modal */}
      <CredentialsModal
        isOpen={isCredsModalOpen}
        onClose={() => setIsCredsModalOpen(false)}
        authConfig={authConfig}
        onSaveAuthConfig={handleSaveAuthConfig}
        isSignedIn={isSignedIn}
        clerkToken={clerkToken}
        savedUserConfig={savedUserConfig}
      />
    </div>
  );
};

export default Home;
