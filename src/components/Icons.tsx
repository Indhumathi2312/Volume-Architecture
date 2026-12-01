import type { CoreValueIconName } from "@/data/coreValues";

export function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 8H16M16 8L10 2M16 8L10 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 13L13 3M13 3H5M13 3V11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ArrowDownLeftThinIcon({ className = "w-32 h-32" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 128"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M108 20L20 108M20 108H78M20 108V50"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function ChevronDoubleIcon({
  direction,
  className = "w-4 h-4",
}: {
  direction: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 18 14"
      fill="none"
      className={direction === "right" ? `${className} rotate-180` : className}
      aria-hidden="true"
    >
      <path
        d="M7.5 2L2.5 7L7.5 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M14.5 2L9.5 7L14.5 12"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function CoreValueIcon({
  name,
  className = "w-4 h-4",
}: {
  name: CoreValueIconName;
  className?: string;
}) {
  switch (name) {
    case "person-rays":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="12" cy="7" r="2.6" />
          <path d="M7.5 20V14.5L9.5 11.5H14.5L16.5 14.5V20H14.5V15.5H13.5V20H10.5V15.5H9.5V20H7.5Z" />
          <path d="M12 1.5V3.5M4.5 4.5L6 6M19.5 4.5L18 6M2.5 11H4.5M19.5 11H21.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
        </svg>
      );
    case "location-crosshairs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <path d="M12 2V5.5M12 18.5V22M2 12H5.5M18.5 12H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
        </svg>
      );
    case "infinity":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M18.2 8C16 8 14.3 9.7 12 12C9.7 14.3 8 16 5.8 16C3.7 16 2 14.2 2 12C2 9.8 3.7 8 5.8 8C8 8 9.7 9.7 12 12C14.3 14.3 16 16 18.2 16C20.3 16 22 14.2 22 12C22 9.8 20.3 8 18.2 8Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case "cubes":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2L17 4.8V10.4L12 13.2L7 10.4V4.8L12 2ZM6 11.8L11 14.6V20.2L6 23L1 20.2V14.6L6 11.8ZM18 11.8L23 14.6V20.2L18 23L13 20.2V14.6L18 11.8Z" />
        </svg>
      );
    case "seedling":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 21V11C12 6.6 15.6 3 20 3H21V4C21 8.4 17.4 12 13 12H12V21H10V14H9C5.1 14 2 10.9 2 7V6H3C6.9 6 10 9.1 10 13V21H12Z" />
        </svg>
      );
    case "drafting-compass":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="2" />
          <path d="M12 2V3.3M10.8 7.5L5.5 21M13.2 7.5L18.5 21M6 15H18" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      );
  }
}
