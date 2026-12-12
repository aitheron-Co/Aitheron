import { DesktopDropdown, MobileExpandable } from "./NavDropdown.jsx";
import { navLinks } from "../data/serviceNav.js";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";

export function ServicesDropdown({ buttonClassName, align }) {
  const { lang } = useI18n();
  return (
    <DesktopDropdown
      label={ui[lang].services}
      links={navLinks(lang)}
      buttonClassName={buttonClassName}
      panelClassName="w-72"
      align={align}
    />
  );
}

export function ServicesMobileList({ onNavigate }) {
  const { lang } = useI18n();
  return <MobileExpandable label={ui[lang].services} links={navLinks(lang)} onNavigate={onNavigate} />;
}
