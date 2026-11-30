"use client";

import { type HTMLAttributes, type ReactNode, type Ref } from "react";

type SakugaCheckboxElement = HTMLElement & { checked: boolean };

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-checkbox": HTMLAttributes<SakugaCheckboxElement> & {
        checked: boolean;
        variant: "quiet";
        ref: Ref<SakugaCheckboxElement>;
      };
    }
  }
}

export function SakugaStudioCheckbox({
  ready,
  checked,
  onChange,
  children,
}: {
  ready: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return ready ? (
    <sakuga-checkbox
      className="studio-sakuga-checkbox"
      variant="quiet"
      checked={checked}
      ref={(element) => {
        if (!element) return;
        // Upstream dispatches a native change from the host after updating its input.
        const change = () => onChange(element.checked);
        element.addEventListener("change", change);
        return () => element.removeEventListener("change", change);
      }}
    >
      {children}
    </sakuga-checkbox>
  ) : (
    <label className="studio-sakuga-checkbox flex cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        className="size-5 shrink-0 accent-sky-600"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {children}
    </label>
  );
}
