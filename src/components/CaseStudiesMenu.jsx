import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES_PATH, caseStudies, caseStudyPath } from "../data/caseStudies.js";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" />
    </svg>
  );
}

// Desktop dropdown. Opens on hover, on keyboard focus, and on click or tap.
// Escape closes it, and so does moving focus or the pointer away.
export function CaseStudiesDropdown({ buttonClassName }) {
  const [open, setOpen] = useState(false);
  const openedByHover = useRef(false);
  const wrapper = useRef(null);
  const button = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (wrapper.current && !wrapper.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div
      ref={wrapper}
      className="relative shrink-0"
      onMouseEnter={() => {
        openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        setOpen(false);
      }}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open ? "true" : "false"}
        aria-controls={listId}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded hover:text-yellow-400 ${focusRing} ${buttonClassName ?? ""}`}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onClick={() => {
          if (openedByHover.current) {
            // The pointer already opened it; a click keeps it open.
            openedByHover.current = false;
            setOpen(true);
          } else {
            setOpen((value) => !value);
          }
        }}
      >
        Case Studies
        <Chevron open={open} />
      </button>
      <div
        id={listId}
        className={`${open ? "block" : "hidden"} absolute left-0 top-full z-[90] w-80 pt-2`}
      >
        <ul className="rounded-2xl bg-neutral-950 p-2 text-sm shadow-xl ring-1 ring-yellow-500/40">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link
                to={caseStudyPath(study.slug)}
                className={`block rounded-xl px-3 py-2 text-white/90 hover:bg-white/10 hover:text-yellow-300 ${focusRing}`}
                onClick={() => setOpen(false)}
              >
                {study.title}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-white/10 pt-1">
            <Link
              to={CASE_STUDIES_PATH}
              className={`block rounded-xl px-3 py-2 font-semibold text-yellow-300 hover:bg-white/10 hover:text-yellow-200 ${focusRing}`}
              onClick={() => setOpen(false)}
            >
              All case studies
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

// Mobile menu: a button that expands the same list in place.
export function CaseStudiesMobileList({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open ? "true" : "false"}
        aria-controls={listId}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-white/10 ${focusRing}`}
        onClick={() => setOpen((value) => !value)}
      >
        Case Studies
        <Chevron open={open} />
      </button>
      <ul id={listId} className={`${open ? "grid" : "hidden"} mt-1 gap-1 border-l border-yellow-500/40 pl-3 ml-3 text-sm`}>
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <Link
              to={caseStudyPath(study.slug)}
              className={`block rounded-lg px-3 py-2 text-white/90 hover:bg-white/10 ${focusRing}`}
              onClick={onNavigate}
            >
              {study.title}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to={CASE_STUDIES_PATH}
            className={`block rounded-lg px-3 py-2 font-semibold text-yellow-300 hover:bg-white/10 ${focusRing}`}
            onClick={onNavigate}
          >
            All case studies
          </Link>
        </li>
      </ul>
    </div>
  );
}
