const FeatureCard = ({ title, description, icon }) => {
  return (
    <div className="group rounded-3xl border border-white/60 bg-white/60 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition hover:-translate-y-1">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
