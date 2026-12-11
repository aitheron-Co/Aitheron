function FlowArrow({ label, down = false }) {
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

function Node({ step, title, body, children }) {
  return (
    <div className="h-full rounded-2xl bg-white/5 p-4 ring-1 ring-yellow-500/40">
      {step ? <span className="text-xs font-bold text-yellow-300">{step}</span> : null}
      <h3 className={`${step ? "mt-2" : ""} text-base font-semibold text-white`}>{title}</h3>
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
      aria-describedby="shipping-platform-diagram-desc"
    >
      <figcaption id="shipping-platform-diagram-title" className="text-base font-semibold text-white">
        How the platform fits together
      </figcaption>
      <p id="shipping-platform-diagram-desc" className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
        Four tiers. The browser connects to ORDS on the application server and to the Oracle Forms server.
        Both servers connect to the database server, where Oracle Database 26ai and Oracle APEX run.
        APEX talks to the database directly. Jasper, on the application server, reads report data from the database.
      </p>

      <div className="mt-6">
        <Node
          step="01"
          title="Users / browser"
          body="People reach ORDS and the Oracle Forms server from a web browser."
        />
      </div>

      <div className="mt-2 grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <FlowArrow down label="Browser to ORDS" />
          <Node step="02" title="Application server" body="ORDS and Jasper reports run on this server.">
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>ORDS</li>
              <li>Jasper reports, for printing</li>
            </ul>
          </Node>
        </div>
        <div className="flex flex-col gap-2">
          <FlowArrow down label="Browser to Forms" />
          <Node
            step="03"
            title="Oracle Forms server"
            body="Oracle Forms runs on its own server. Users open it from the browser."
          />
        </div>
      </div>

      <div className="mt-2 grid gap-2 lg:grid-cols-2">
        <FlowArrow down label="Application server to the database" />
        <FlowArrow down label="Forms server to the database" />
      </div>

      <div className="mt-2">
        <Node
          step="04"
          title="Database server"
          body="Oracle Database 26ai, with Oracle APEX running in the database."
        >
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            <li>Oracle Database 26ai</li>
            <li>Oracle APEX, in the database</li>
          </ul>
        </Node>
      </div>

      <div className="mt-4 flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <Node title="Jasper reports" body="Printing runs beside ORDS on the application server." />
        </div>
        <FlowArrow label="Report data" />
        <div className="min-w-0 flex-1">
          <Node title="Oracle Database 26ai" body="Jasper reads report data from this database." />
        </div>
      </div>

      <ul className="mt-5 text-sm text-white">
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h40M34 1l7 5-7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Solid arrow: connection in this installation
        </li>
      </ul>
    </figure>
  );
}
