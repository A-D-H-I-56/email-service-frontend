const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 cursor-pointer";

  const variants = {
    primary:
      "bg-slate-900 text-white shadow-[0_4px_16px_rgba(15,23,42,0.15)] hover:bg-slate-800 hover:shadow-[0_8px_24px_rgba(15,23,42,0.22)] focus-visible:ring-slate-900",
    amber:
      "bg-amber-500 text-slate-950 font-bold shadow-[0_4px_16px_rgba(245,158,11,0.25)] hover:bg-amber-400 hover:shadow-[0_8px_24px_rgba(245,158,11,0.35)] focus-visible:ring-amber-500",
    ghost:
      "bg-white/80 text-slate-800 border border-slate-200/80 shadow-sm hover:bg-white hover:border-slate-300 focus-visible:ring-slate-900",
    subtle:
      "bg-slate-100 text-slate-700 border border-slate-200/60 hover:bg-slate-200/70 focus-visible:ring-slate-900",
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
