const Textarea = ({ label, hint, error, id, className = "", ...props }) => {
  const textareaId =
    id || props.name || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <label htmlFor={textareaId} className="block space-y-2 text-sm">
      <span className="font-semibold text-slate-800">{label}</span>
      <textarea
        id={textareaId}
        className={`min-h-[140px] w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 ${className}`}
        {...props}
      />
      {hint && !error && <span className="text-xs text-slate-500">{hint}</span>}
      {error && <span className="text-xs text-rose-600">{error}</span>}
    </label>
  );
};

export default Textarea;
