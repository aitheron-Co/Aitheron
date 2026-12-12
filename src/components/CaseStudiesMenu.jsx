import { DesktopDropdown, MobileExpandable } from "./NavDropdown.jsx";
import { CASE_STUDIES_PATH, caseStudyPath, getCaseStudies } from "../data/caseStudies.js";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";

export function CaseStudiesDropdown({ buttonClassName, align }) {
  const { lang } = useI18n();
  const links = [
    ...getCaseStudies(lang).map((study) => ({ to: caseStudyPath(study.slug), label: study.title })),
    { to: CASE_STUDIES_PATH, label: ui[lang].allCaseStudies, emphasis: true },
  ];
  return (
    <DesktopDropdown
      label={ui[lang].caseStudies}
      links={links}
      buttonClassName={buttonClassName}
      panelClassName="w-80"
      align={align}
    />
  );
}

export function CaseStudiesMobileList({ onNavigate }) {
  const { lang } = useI18n();
  const links = [
    ...getCaseStudies(lang).map((study) => ({ to: caseStudyPath(study.slug), label: study.title })),
    { to: CASE_STUDIES_PATH, label: ui[lang].allCaseStudies, emphasis: true },
  ];
  return <MobileExpandable label={ui[lang].caseStudies} links={links} onNavigate={onNavigate} />;
}
