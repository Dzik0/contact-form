import type { ReactNode } from "react";

type RadioElementContainerProps = {
  children: ReactNode;
};

export default function RadioElementContainer({
  children,
}: RadioElementContainerProps) {
  return <div className="flex flex-col gap-3">{children}</div>;
}
