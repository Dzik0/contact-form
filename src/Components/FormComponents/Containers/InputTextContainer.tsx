import type { ReactNode } from "react";

type InputTextContainerProps = {
  children: ReactNode;
};

export default function InputTextContainer({
  children,
}: InputTextContainerProps) {
  return <div className="flex flex-col gap-6 md:flex-row">{children}</div>;
}
