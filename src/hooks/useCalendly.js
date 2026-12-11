import { useEffect, useRef } from "react";

export const CALENDLY_URL =
  "https://calendly.com/aitheron/new-meeting?background_color=000000&text_color=ffffff&primary_color=d4a017";

// Same popup-then-redirect behaviour as the homepage Book a Call button.
export function useCalendly() {
  const timers = useRef([]);

  useEffect(() => {
    const active = timers.current;
    return () => {
      active.forEach((id) => {
        clearInterval(id);
        clearTimeout(id);
      });
    };
  }, []);

  function openCalendly(event) {
    event?.preventDefault?.();

    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      return;
    }

    const tryLater = setInterval(() => {
      if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
        clearInterval(tryLater);
        window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      }
    }, 200);

    const giveUp = setTimeout(() => {
      try {
        clearInterval(tryLater);
      } catch {
        // The interval may already have been cleared.
      }
      if (!(window.Calendly && typeof window.Calendly.initPopupWidget === "function")) {
        window.location.href = CALENDLY_URL;
      }
    }, 1500);

    timers.current.push(tryLater, giveUp);
  }

  return openCalendly;
}
