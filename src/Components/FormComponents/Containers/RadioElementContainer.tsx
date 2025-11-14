import type { ReactNode } from "react";

type RadioElementContainerProps = {
  children: ReactNode;
  error?: boolean;
};

export default function RadioElementContainer({
  children,
  error,
}: RadioElementContainerProps) {
  return (
    <div className="flex flex-col gap-3">
      {children}
      {error && <p className="text-my-red text-xs">This field is required!</p>}
    </div>
  );
}
