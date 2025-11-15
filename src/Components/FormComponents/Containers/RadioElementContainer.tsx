import type { ReactNode } from "react";

type RadioElementContainerProps = {
  children: ReactNode;
  error?: string;
};

export default function RadioElementContainer({
  children,
  error,
}: RadioElementContainerProps) {
  return (
    <div className="flex flex-col gap-3">
      {children}
      {error && <p className="text-my-red text-xs">{error}</p>}
    </div>
  );
}
