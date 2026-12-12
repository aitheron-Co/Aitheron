import { DesktopDropdown, MobileExpandable } from "./NavDropdown.jsx";
import { CASE_STUDIES_PATH, caseStudies, caseStudyPath } from "../data/caseStudies.js";

const caseStudyLinks = [
  ...caseStudies.map((study) => ({ to: caseStudyPath(study.slug), label: study.title })),
  { to: CASE_STUDIES_PATH, label: "All case studies", emphasis: true },
];

export function CaseStudiesDropdown({ buttonClassName, align }) {
  return (
    <DesktopDropdown
      label="Case Studies"
      links={caseStudyLinks}
      buttonClassName={buttonClassName}
      panelClassName="w-80"
      align={align}
    />
  );
}

export function CaseStudiesMobileList({ onNavigate }) {
  return <MobileExpandable label="Case Studies" links={caseStudyLinks} onNavigate={onNavigate} />;
}
