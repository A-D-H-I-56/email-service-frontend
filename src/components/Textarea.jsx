const Textarea = ({ label, hint, error, id, className = "", ...props }) => {
  const textareaId = id || props.name || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <label htmlFor={textareaId} className="block space-y-1.5 text-xs">
      <span className="font-semibold text-slate-700">{label}</span>
      <textarea
        id={textareaId}
        className={`w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-xs text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-900/5 leading-relaxed ${className}`}
        {...props}
      />
      {hint && !error && <span className="text-[11px] text-slate-400">{hint}</span>}
      {error && <span className="text-[11px] text-rose-600 font-medium">{error}</span>}
    </label>
  );
};

export default Textarea;
