import { useState, useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import { X, Key, ShieldCheck, CheckCircle2, AlertCircle, Loader2, Copy, Check } from "lucide-react";
import Button from "./Button.jsx";
import Input from "./Input.jsx";
import { verifyCredentials, saveUserConfig } from "../services/api.js";

const CredentialsModal = ({
  isOpen,
  onClose,
  authConfig,
  onSaveAuthConfig,
  isSignedIn,
  clerkToken,
  savedUserConfig,
}) => {
  const { getToken } = useAuth?.() || { getToken: async () => null };
  const [authType, setAuthType] = useState(authConfig.type || "app_password");
  const [formData, setFormData] = useState({
    user: authConfig.user || "",
    pass: authConfig.pass || "",
    clientId: authConfig.clientId || "",
    clientSecret: authConfig.clientSecret || "",
    refreshToken: authConfig.refreshToken || "",
    defaultSenderName: authConfig.defaultSenderName || "",
  });

  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [copiedKey, setCopiedKey] = useState(false);

  useEffect(() => {
    if (savedUserConfig) {
      setFormData((prev) => ({
        ...prev,
        user: savedUserConfig.emailUser || prev.user,
        defaultSenderName: savedUserConfig.defaultSenderName || prev.defaultSenderName,
        clientId: savedUserConfig.clientId || prev.clientId,
      }));
      setAuthType(savedUserConfig.authType || "app_password");
    }
  }, [savedUserConfig]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const payload = {
        type: authType,
        user: formData.user.trim(),
        ...(authType === "app_password"
          ? { pass: formData.pass.trim() }
          : {
              clientId: formData.clientId.trim(),
              clientSecret: formData.clientSecret.trim(),
              refreshToken: formData.refreshToken.trim(),
            }),
      };

      const res = await verifyCredentials(payload);
      setTestResult({ success: true, message: res.message || "Connection verified!" });
    } catch (err) {
      setTestResult({ success: false, message: err.message });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const configToSave = {
        type: authType,
        user: formData.user.trim(),
        defaultSenderName: formData.defaultSenderName.trim(),
        ...(authType === "app_password"
          ? { pass: formData.pass.trim() }
          : {
              clientId: formData.clientId.trim(),
              clientSecret: formData.clientSecret.trim(),
              refreshToken: formData.refreshToken.trim(),
            }),
      };

      // Always save to parent local state & localStorage first
      onSaveAuthConfig(configToSave);

      // If signed in, also sync to MongoDB
      const activeToken = clerkToken || (await getToken());
      if (isSignedIn && activeToken) {
        try {
          const res = await saveUserConfig(
            {
              emailUser: formData.user.trim(),
              authType,
              appPassword: formData.pass.trim(),
              clientId: formData.clientId.trim(),
              clientSecret: formData.clientSecret.trim(),
              refreshToken: formData.refreshToken.trim(),
              defaultSenderName: formData.defaultSenderName.trim(),
            },
            activeToken
          );
          if (res?.apiKey) {
            setTestResult({ success: true, message: "Saved and synced with MongoDB!" });
          }
        } catch (syncErr) {
          console.warn("MongoDB sync notice:", syncErr.message);
        }
      }

      onClose();
    } catch (err) {
      setTestResult({ success: false, message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const copyApiKey = async () => {
    if (savedUserConfig?.apiKey) {
      await navigator.clipboard.writeText(savedUserConfig.apiKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/80 bg-white p-6 sm:p-8 shadow-2xl animate-fade-up">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
            <Key className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Sender Credentials
            </h2>
            <p className="text-xs text-slate-500">
              {isSignedIn ? "Saved securely encrypted in MongoDB" : "Stored locally in your browser"}
            </p>
          </div>
        </div>

        {/* API Key Banner if signed in */}
        {isSignedIn && savedUserConfig?.apiKey && (
          <div className="mt-5 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 text-xs text-emerald-900 flex items-center justify-between">
            <div>
              <span className="font-semibold block">Your API Key (for cURL / apps):</span>
              <code className="text-[11px] font-mono text-emerald-700 break-all">
                {savedUserConfig.apiKey}
              </code>
            </div>
            <button
              type="button"
              onClick={copyApiKey}
              className="ml-2 flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm border border-emerald-200"
            >
              {copiedKey ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
              {copiedKey ? "Copied" : "Copy"}
            </button>
          </div>
        )}

        {/* Auth Type Switcher */}
        <div className="mt-6 flex rounded-2xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setAuthType("app_password")}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
              authType === "app_password"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Gmail App Password (Fastest)
          </button>
          <button
            type="button"
            onClick={() => setAuthType("oauth2")}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
              authType === "oauth2"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Gmail OAuth2
          </button>
        </div>

        {/* Configuration Form */}
        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <Input
            label="Your Gmail Address"
            name="user"
            type="email"
            required
            value={formData.user}
            onChange={handleChange}
            placeholder="you@gmail.com"
          />

          <Input
            label="Default Sender Display Name (Optional)"
            name="defaultSenderName"
            value={formData.defaultSenderName}
            onChange={handleChange}
            placeholder="e.g., Alex from Acme Corp"
          />

          {authType === "app_password" ? (
            <div className="space-y-2">
              <Input
                label="16-Character App Password"
                name="pass"
                type="password"
                required={!savedUserConfig?.hasSavedCredentials}
                value={formData.pass}
                onChange={handleChange}
                placeholder={savedUserConfig?.hasSavedCredentials ? "•••••••••••••••• (Saved)" : "abcd efgh ijkl mnop"}
              />
              <p className="text-[11px] leading-relaxed text-slate-500">
                Generate in your{" "}
                <a
                  href="https://myaccount.google.com/apppasswords"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-slate-900 underline"
                >
                  Google Account $\rightarrow$ Security $\rightarrow$ 2-Step Verification $\rightarrow$ App Passwords
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="Google Client ID"
                name="clientId"
                required
                value={formData.clientId}
                onChange={handleChange}
                placeholder="xxxx.apps.googleusercontent.com"
              />
              <Input
                label="Google Client Secret"
                name="clientSecret"
                type="password"
                required
                value={formData.clientSecret}
                onChange={handleChange}
                placeholder="GOCSPX-xxxx"
              />
              <Input
                label="Google Refresh Token"
                name="refreshToken"
                type="password"
                required
                value={formData.refreshToken}
                onChange={handleChange}
                placeholder="1//04xxxx..."
              />
            </div>
          )}

          {/* Test Status Banner */}
          {testResult && (
            <div
              className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-xs ${
                testResult.success
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testing || !formData.user}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition disabled:opacity-50"
            >
              {testing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              )}
              {testing ? "Testing..." : "Test Connection"}
            </button>

            <div className="flex gap-2">
              <Button variant="ghost" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Credentials"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CredentialsModal;
