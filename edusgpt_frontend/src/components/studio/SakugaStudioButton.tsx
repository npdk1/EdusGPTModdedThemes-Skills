"use client";

import Script from "next/script";
import { useState, type HTMLAttributes, type ReactNode } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": HTMLAttributes<HTMLElement> & { disabled: boolean; variant: "secondary" };
    }
  }
}

export function SakugaStudioButton({
  children,
  disabled,
  onClick,
}: {
  children: ReactNode;
  disabled: boolean;
  onClick: () => void;
}) {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Script
        src="/sakuga-vfx/button.js"
        onReady={() => { void customElements.whenDefined("sakuga-button").then(() => setReady(true)); }}
      />
      {ready ? (
        <sakuga-button
          className="studio-sakuga-button"
          variant="secondary"
          data-tour="studio-submit"
          data-study-action=""
          disabled={disabled}
          onClick={onClick}
        >
          {children}
        </sakuga-button>
      ) : (
        <button
          className="studio-sakuga-button"
          type="button"
          data-tour="studio-submit"
          data-study-action=""
          disabled={disabled}
          onClick={onClick}
        >
          {children}
        </button>
      )}
    </>
  );
}
