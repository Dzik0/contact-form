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
    <div>
      <div className="mb-2 flex flex-col gap-3 md:flex-row">{children}</div>
      {error && <p className="text-my-red text-xs">{error}</p>}
    </div>
  );
}
