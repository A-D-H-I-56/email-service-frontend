import { Clock, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";

const HistoryLog = ({ logs, onRefresh, onSelectLog }) => {
  return (
    <div className="flex flex-col h-full rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden text-xs">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <div className="flex items-center gap-2 font-semibold text-slate-700">
          <Clock className="h-4 w-4 text-slate-500" />
          Send History & Activity Log
        </div>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 transition"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto p-2">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-slate-400">
            <Clock className="h-8 w-8 mb-2 stroke-1" />
            <p className="font-medium">No emails sent yet</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Sent emails will show up here with live status & latency.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {logs.map((log, index) => (
              <div
                key={log._id || index}
                className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition cursor-pointer"
                onClick={() => onSelectLog && onSelectLog(log)}
              >
                <div className="flex items-start gap-2.5 overflow-hidden pr-2">
                  {log.status === "sent" ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-rose-600 mt-0.5 shrink-0" />
                  )}
                  <div className="truncate">
                    <p className="font-semibold text-slate-900 truncate">
                      {log.subject || "(No subject)"}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      To: {log.recipient}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                      log.status === "sent"
                        ? "bg-emerald-100/80 text-emerald-800"
                        : "bg-rose-100/80 text-rose-800"
                    }`}
                  >
                    {log.latencyMs ? `${log.latencyMs}ms` : log.status}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {new Date(log.createdAt || log.timestamp || Date.now()).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryLog;
