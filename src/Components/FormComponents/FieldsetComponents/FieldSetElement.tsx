import type { ReactNode } from "react";

type FieldSetElementProps = {
  children: ReactNode;
};

export default function FieldSetElement({ children }: FieldSetElementProps) {
  return <fieldset className="flex flex-col gap-3">{children}</fieldset>;
}
