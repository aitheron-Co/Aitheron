import { faqPageJsonLd, getHealthCheckFaq } from "../data/healthCheckFaq.js";
import { useI18n } from "../i18n/context.js";
import JsonLd from "./JsonLd.jsx";

export default function HealthCheckFaq() {
  const { lang } = useI18n();
  const items = getHealthCheckFaq(lang);

  return (
    <>
      <dl className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.question} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">{item.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">{item.answer}</dd>
          </div>
        ))}
      </dl>
      <JsonLd data={faqPageJsonLd(items, lang)} />
    </>
  );
}
