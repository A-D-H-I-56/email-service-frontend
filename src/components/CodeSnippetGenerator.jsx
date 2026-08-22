import { useState } from "react";
import { Copy, Check, Terminal } from "lucide-react";

const CodeSnippetGenerator = ({ formData, authConfig, apiKey }) => {
  const [activeTab, setActiveTab] = useState("curl");
  const [copied, setCopied] = useState(false);

  const apiBaseUrl = window.location.origin;

  const getCurlSnippet = () => {
    const payload = {
      message: {
        to: formData.to || "recipient@example.com",
        subject: formData.subject || "Your Subject",
        html: formData.htmlContent || "<p>Hello world</p>",
        ...(formData.fromName ? { fromName: formData.fromName } : {}),
      },
      ...(!apiKey && authConfig?.user
        ? {
            auth: {
              type: authConfig.type || "app_password",
              user: authConfig.user,
              pass: authConfig.pass || "xxxx-xxxx-xxxx-xxxx",
            },
          }
        : {}),
    };

    const authHeader = apiKey ? `  -H "x-api-key: ${apiKey}" \\\n` : "";

    return `curl -X POST "${apiBaseUrl}/api/send-email" \\
  -H "Content-Type: application/json" \\
${authHeader}  -d '${JSON.stringify(payload, null, 2)}'`;
  };

  const getJsSnippet = () => {
    const payload = {
      message: {
        to: formData.to || "recipient@example.com",
        subject: formData.subject || "Your Subject",
        html: formData.htmlContent || "<p>Hello world</p>",
        ...(formData.fromName ? { fromName: formData.fromName } : {}),
      },
      ...(!apiKey && authConfig?.user
        ? {
            auth: {
              type: authConfig.type || "app_password",
              user: authConfig.user,
              pass: authConfig.pass || "xxxx-xxxx-xxxx-xxxx",
            },
          }
        : {}),
    };

    return `const response = await fetch("${apiBaseUrl}/api/send-email", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",${apiKey ? `\n    "x-api-key": "${apiKey}",` : ""}
  },
  body: JSON.stringify(${JSON.stringify(payload, null, 2)}),
});

const data = await response.json();
console.log("Result:", data);`;
  };

  const getPythonSnippet = () => {
    const payload = {
      message: {
        to: formData.to || "recipient@example.com",
        subject: formData.subject || "Your Subject",
        html: formData.htmlContent || "<p>Hello world</p>",
        ...(formData.fromName ? { fromName: formData.fromName } : {}),
      },
      ...(!apiKey && authConfig?.user
        ? {
            auth: {
              type: authConfig.type || "app_password",
              user: authConfig.user,
              pass: authConfig.pass || "xxxx-xxxx-xxxx-xxxx",
            },
          }
        : {}),
    };

    return `import requests

url = "${apiBaseUrl}/api/send-email"
headers = {
    "Content-Type": "application/json",${apiKey ? `\n    "x-api-key": "${apiKey}",` : ""}
}
payload = ${JSON.stringify(payload, null, 4)}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`;
  };

  const getSnippet = () => {
    switch (activeTab) {
      case "curl":
        return getCurlSnippet();
      case "js":
        return getJsSnippet();
      case "python":
        return getPythonSnippet();
      default:
        return getCurlSnippet();
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(getSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full rounded-3xl border border-slate-200/80 bg-slate-950 text-slate-100 shadow-sm overflow-hidden font-mono text-xs">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span className="font-sans font-semibold text-slate-200">
            API Integration Code
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-slate-800/80 p-1">
            {["curl", "js", "python"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  activeTab === tab
                    ? "bg-slate-700 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-500/20 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/30 transition"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Viewer Body */}
      <div className="flex-1 p-4 overflow-auto min-h-[360px]">
        <pre className="text-slate-300 whitespace-pre-wrap break-all leading-relaxed">
          {getSnippet()}
        </pre>
      </div>
    </div>
  );
};

export default CodeSnippetGenerator;
