const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-slate-900 text-white shadow-[0_12px_30px_rgba(15,23,42,0.2)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.25)] focus-visible:ring-slate-900",
    ghost:
      "bg-white/70 text-slate-900 ring-1 ring-slate-900/10 hover:bg-white focus-visible:ring-slate-900",
    subtle:
      "bg-slate-100 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-200 focus-visible:ring-slate-900",
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
