import type { ReactNode } from "react";

type LegendComponentProps = {
  children: ReactNode;
};

export default function LegendComponent({ children }: LegendComponentProps) {
  return (
    <legend className="text-my-grey-900 mb-3">
      {children} <span className="text-green-600">*</span>
    </legend>
  );
}
