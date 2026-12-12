import { DesktopDropdown, MobileExpandable } from "./NavDropdown.jsx";
import { serviceNavLinks } from "../data/serviceNav.js";

export function ServicesDropdown({ buttonClassName, align }) {
  return (
    <DesktopDropdown
      label="Services"
      links={serviceNavLinks}
      buttonClassName={buttonClassName}
      panelClassName="w-72"
      align={align}
    />
  );
}

export function ServicesMobileList({ onNavigate }) {
  return <MobileExpandable label="Services" links={serviceNavLinks} onNavigate={onNavigate} />;
}
