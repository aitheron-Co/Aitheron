import { FlowArrow, Node } from "./DiagramParts.jsx";

// Two database servers joined by replication, with one controller below them.
// Used by the disaster recovery and high availability case studies.
export default function ReplicationPairDiagram({ id, heading, description, primary, standby, link, controller, legend }) {
  return (
    <figure
      className="rounded-3xl bg-neutral-950 p-4 ring-1 ring-white/10 sm:p-6"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
    >
      <figcaption id={`${id}-title`} className="text-base font-semibold text-white">
        {heading}
      </figcaption>
      <p id={`${id}-desc`} className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
        {description}
      </p>

      <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-stretch">
        <div className="min-w-0 flex-1">
          <Node step="01" title={primary.title} body={primary.body}>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              {primary.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Node>
        </div>
        <FlowArrow label={link} />
        <div className="min-w-0 flex-1">
          <Node step="02" title={standby.title} body={standby.body}>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              {standby.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Node>
        </div>
      </div>

      <div className="mt-2 grid gap-2 lg:grid-cols-2">
        <FlowArrow down label={controller.arrowLeft} />
        <FlowArrow down label={controller.arrowRight} />
      </div>

      <div className="mt-2">
        <Node step="03" title={controller.title} body={controller.body}>
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            {controller.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Node>
      </div>

      <ul className="mt-5 text-sm text-white">
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h40M34 1l7 5-7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {legend}
        </li>
      </ul>
    </figure>
  );
}
