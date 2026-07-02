const FormField = ({ label, error, icon: Icon, children, required }) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-semibold text-slate-700">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Icon size={16} />
        </div>
      )}
      {children}
    </div>
    {error && (
      <p className="text-xs text-red-500 flex items-center gap-1 animate-fade-in">
        <span>⚠</span> {error}
      </p>
    )}
  </div>
);

export default FormField;
