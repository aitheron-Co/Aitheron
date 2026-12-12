export function FlowArrow({ label, down = false }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 text-yellow-300">
      {label ? (
        <span className="text-center text-xs font-bold uppercase tracking-wide text-yellow-200">{label}</span>
      ) : null}
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${down ? "rotate-90" : "rotate-90 lg:rotate-0"}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function Node({ step, title, body, children }) {
  return (
    <div className="h-full rounded-2xl bg-white/5 p-4 ring-1 ring-yellow-500/40">
      {step ? <span className="text-xs font-bold text-yellow-300">{step}</span> : null}
      <h3 className={`${step ? "mt-2" : ""} text-base font-semibold text-white`}>{title}</h3>
      {body ? <p className="mt-1 text-sm leading-snug text-white/80">{body}</p> : null}
      {children}
    </div>
  );
}
