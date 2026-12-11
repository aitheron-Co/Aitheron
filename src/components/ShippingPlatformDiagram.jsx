function FlowArrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-yellow-300">
      <svg viewBox="0 0 24 24" className="h-6 w-6 rotate-90 lg:rotate-0" fill="none">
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

function Badge({ children }) {
  return (
    <span className="inline-block rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-black">
      {children}
    </span>
  );
}

function Node({ step, title, body, badge, dashed = false }) {
  const frame = dashed
    ? "border-2 border-dashed border-yellow-300 bg-black"
    : "bg-white/5 ring-1 ring-yellow-500/40";

  return (
    <div className={`h-full rounded-2xl p-4 ${frame}`}>
      <div className="flex flex-wrap items-center gap-2">
        {step ? <span className="text-xs font-bold text-yellow-300">{step}</span> : null}
        {badge ? <Badge>{badge}</Badge> : null}
      </div>
      <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-snug text-white/80">{body}</p>
    </div>
  );
}

export default function ShippingPlatformDiagram() {
  return (
    <figure
      className="rounded-3xl bg-neutral-950 p-4 ring-1 ring-white/10 sm:p-6"
      aria-labelledby="shipping-platform-diagram-title"
    >
      <figcaption id="shipping-platform-diagram-title" className="text-base font-semibold text-white">
        How the platform fits together
      </figcaption>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
        Solid arrows are the current path: browser, Oracle APEX, ORDS REST APIs, then Oracle Database 26ai.
        Jasper reports print documents from this platform. Oracle Forms is dashed because that integration is the next phase.
      </p>

      <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-stretch">
        <div className="min-w-0 lg:flex-1">
          <Node
            step="01"
            title="Users / browser"
            body="Staff open the application in a web browser."
          />
        </div>
        <FlowArrow />
        <div className="min-w-0 lg:flex-1">
          <Node step="02" title="Oracle APEX" body="Application UI." />
        </div>
        <FlowArrow />
        <div className="min-w-0 lg:flex-1">
          <Node step="03" title="ORDS REST APIs" body="REST layer in front of the database." />
        </div>
        <FlowArrow />
        <div className="min-w-0 lg:flex-1">
          <Node step="04" title="Oracle Database 26ai" body="Database for the platform." />
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Node
          badge="Printing"
          title="Jasper reporting service"
          body="Document printing for the platform, used from the application."
        />
        <Node
          dashed
          badge="Next phase"
          title="Oracle Forms"
          body="Integration is planned. Not part of the platform as built."
        />
      </div>

      <ul className="mt-5 flex flex-col gap-2 text-sm text-white sm:flex-row sm:gap-6">
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h40M34 1l7 5-7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Solid arrow: current platform
        </li>
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h46" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
          </svg>
          Dashed outline: next phase, not built yet
        </li>
      </ul>
    </figure>
  );
}
