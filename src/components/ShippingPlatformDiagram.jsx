import { FlowArrow, Node } from "./DiagramParts.jsx";

export default function ShippingPlatformDiagram({ copy }) {
  return (
    <figure
      className="rounded-3xl bg-neutral-950 p-4 ring-1 ring-white/10 sm:p-6"
      aria-labelledby="shipping-platform-diagram-title"
      aria-describedby="shipping-platform-diagram-desc"
    >
      <figcaption id="shipping-platform-diagram-title" className="text-base font-semibold text-white">
        {copy.title}
      </figcaption>
      <p id="shipping-platform-diagram-desc" className="mt-2 max-w-3xl text-sm leading-relaxed text-white/80">
        {copy.description}
      </p>

      <div className="mt-6">
        <Node step="01" title={copy.browserTitle} body={copy.browserBody} />
      </div>

      <div className="mt-2 grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-2">
          <FlowArrow down label={copy.toOrds} />
          <Node step="02" title={copy.appTitle} body={copy.appBody}>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              {copy.appItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Node>
        </div>
        <div className="flex flex-col gap-2">
          <FlowArrow down label={copy.toForms} />
          <Node step="03" title={copy.formsTitle} body={copy.formsBody} />
        </div>
      </div>

      <div className="mt-2 grid gap-2 lg:grid-cols-2">
        <FlowArrow down label={copy.appToDb} />
        <FlowArrow down label={copy.formsToDb} />
      </div>

      <div className="mt-2">
        <Node step="04" title={copy.dbTitle} body={copy.dbBody}>
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            {copy.dbItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Node>
      </div>

      <div className="mt-4 flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <Node title={copy.jasperTitle} body={copy.jasperBody} />
        </div>
        <FlowArrow label={copy.reportData} />
        <div className="min-w-0 flex-1">
          <Node title={copy.jasperDbTitle} body={copy.jasperDbBody} />
        </div>
      </div>

      <ul className="mt-5 text-sm text-white">
        <li className="flex items-center gap-2">
          <svg viewBox="0 0 48 12" className="h-3 w-10 shrink-0 text-yellow-300" aria-hidden="true" fill="none">
            <path d="M1 6h40M34 1l7 5-7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {copy.legend}
        </li>
      </ul>
    </figure>
  );
}
