import { useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import Input from "../components/Input.jsx";
import Textarea from "../components/Textarea.jsx";

const Home = () => {
  const [formData, setFormData] = useState({
    to: "",
    subject: "",
    htmlContent: "",
  });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [showPayload, setShowPayload] = useState(false);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
  const isReady =
    formData.to.trim() &&
    formData.subject.trim() &&
    formData.htmlContent.trim();

  const highlights = useMemo(
    () => [
      {
        title: "OAuth2 Gmail Delivery",
        description:
          "Secure Gmail OAuth2 flow with refresh tokens, tuned for reliable sending.",
        icon: "O2",
      },
      {
        title: "Rate Limited",
        description:
          "Built-in throttle protection keeps your sender reputation healthy.",
        icon: "RL",
      },
      {
        title: "Lean API",
        description:
          "Focused endpoint design with clear validation and error handling.",
        icon: "API",
      },
    ],
    [],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    if (!isReady) {
      setStatus({
        type: "error",
        message: "Please fill out all fields before sending.",
      });
      return;
    }

    if (!apiBaseUrl) {
      setStatus({
        type: "error",
        message:
          "Set VITE_API_BASE_URL to connect the API (e.g., http://localhost:5000).",
      });
      return;
    }

    try {
      setStatus({ type: "loading", message: "Sending email..." });
      const response = await fetch(`${apiBaseUrl}/api/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus({ type: "success", message: "Email sent successfully." });
      setFormData({ to: "", subject: "", htmlContent: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Failed to send. Check your server and credentials.",
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-amber-50 text-slate-900">
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-20 pt-12 lg:px-12">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
              ES
            </span>
            <div>
              <p className="font-display text-lg">Email Service</p>
              <p className="text-xs text-slate-500">
                Deliver clean, fast email
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost">Docs</Button>
            <Button>Launch Console</Button>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8 animate-fade-up">
            <p className="w-fit rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              Production ready email
            </p>
            <div className="space-y-6">
              <h1 className="font-display text-4xl leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Ship transactional emails with a confident, modern workflow.
              </h1>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                This single endpoint API is designed for product teams that need
                speed, compliance, and clarity. Configure OAuth2 once, then send
                emails safely with real-time feedback.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/80 bg-white/70 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Median send
                </p>
                <p className="mt-2 font-display text-2xl text-slate-900">
                  1.4s
                </p>
              </div>
              <div className="rounded-3xl border border-white/80 bg-white/70 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  OAuth2
                </p>
                <p className="mt-2 font-display text-2xl text-slate-900">
                  Ready
                </p>
              </div>
              <div className="rounded-3xl border border-white/80 bg-white/70 p-4 text-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  SLA
                </p>
                <p className="mt-2 font-display text-2xl text-slate-900">
                  99.9%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/80 bg-white/80 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] animate-fade-up">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Email sandbox
                </p>
                <h2 className="mt-2 font-display text-2xl text-slate-900">
                  Send a test message
                </h2>
              </div>
              <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                OAuth2
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Recipient email"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="you@company.com"
              />
              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Your weekly digest"
              />
              <Textarea
                label="HTML content"
                name="htmlContent"
                value={formData.htmlContent}
                onChange={handleChange}
                placeholder="<h1>Hello team</h1>"
              />

              {status.message && (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "bg-emerald-50 text-emerald-700"
                      : status.type === "loading"
                        ? "bg-slate-100 text-slate-600"
                        : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button type="submit">Send email</Button>
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => setShowPayload((prev) => !prev)}
                >
                  {showPayload ? "Hide payload" : "View payload"}
                </Button>
              </div>

              {showPayload && (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-xs text-slate-600">
                  <pre className="whitespace-pre-wrap break-words">
                    {JSON.stringify(formData, null, 2)}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {highlights.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </section>

        <section className="rounded-[36px] border border-white/70 bg-white/70 p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="font-display text-3xl text-slate-900">
                Design for reliability and clarity.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Pair this frontend with the Express API to monitor send status,
                adjust throughput, and maintain a consistent voice across every
                transactional touchpoint.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl bg-slate-900 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  Monitoring
                </p>
                <p className="mt-3 text-lg font-semibold">
                  Real-time send insights and latency tracking.
                </p>
              </div>
              <div className="rounded-3xl bg-amber-100 p-6 text-slate-900">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Security
                </p>
                <p className="mt-3 text-lg font-semibold">
                  OAuth2-first authentication with strict throttling.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
