function FlowArrow({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 text-yellow-300">
      {label ? (
        <span className="text-xs font-bold uppercase tracking-wide text-yellow-200">{label}</span>
      ) : null}
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 rotate-90 lg:rotate-0"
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

function Badge({ children }) {
  return (
    <span className="inline-block rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-black">
      {children}
    </span>
  );
}

function Node({ step, title, body, badge, dashed = false, children }) {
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
      {body ? <p className="mt-1 text-sm leading-snug text-white/80">{body}</p> : null}
      {children}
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
        The browser connects to ORDS on the application server, where Jasper reports also runs.
        That server reaches the database server: Oracle Database 26ai with Oracle APEX.
        APEX runs in the database and talks to it directly. Jasper reads report data from the database.
        Oracle Forms is a future phase.
      </p>

      <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-stretch">
        <div className="min-w-0 lg:flex-1">
          <Node
            step="01"
            title="Users / browser"
            body="The browser connects to ORDS on the application server."
          />
        </div>
        <FlowArrow />
        <div className="min-w-0 lg:flex-1">
          <Node step="02" title="Application server" body="ORDS and Jasper reports run here.">
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>ORDS</li>
              <li>Jasper reports, for printing</li>
            </ul>
          </Node>
        </div>
        <FlowArrow />
        <div className="min-w-0 lg:flex-1">
          <Node
            step="03"
            title="Database server"
            body="Oracle Database 26ai, with Oracle APEX running in the database."
          >
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>Oracle Database 26ai</li>
              <li>Oracle APEX, in the database</li>
            </ul>
          </Node>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1 rounded-2xl bg-white/5 p-4 ring-1 ring-yellow-500/40">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-300">On the application server</p>
          <h3 className="mt-2 text-base font-semibold text-white">Jasper reports</h3>
          <p className="mt-1 text-sm leading-snug text-white/80">
            Printing runs beside ORDS on this server.
          </p>
        </div>
        <FlowArrow label="Report data" />
        <div className="min-w-0 flex-1 rounded-2xl bg-white/5 p-4 ring-1 ring-yellow-500/40">
          <p className="text-xs font-bold uppercase tracking-wide text-yellow-300">On the database server</p>
          <h3 className="mt-2 text-base font-semibold text-white">Oracle Database 26ai</h3>
          <p className="mt-1 text-sm leading-snug text-white/80">
            Jasper reads report data from this database. APEX uses the same database directly.
          </p>
        </div>
      </div>

      <div className="mt-4">
        <Node
          dashed
          badge="Future phase"
          title="Oracle Forms"
          body="Will be added later. Not part of the current installation."
        />
      </div>

      <ul className="mt-5 flex flex-col gap-3 text-sm text-white sm:flex-row sm:gap-6">
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h40M34 1l7 5-7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Solid arrow: current path
        </li>
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 28" className="h-5 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <rect x="2" y="2" width="44" height="24" rx="4" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
          Dashed outline: future phase
        </li>
      </ul>
    </figure>
  );
}
