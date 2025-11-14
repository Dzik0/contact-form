import type { ReactNode } from "react";

type ButtonElementProps = {
  children: ReactNode;
};

export default function ButtonElement({ children }: ButtonElementProps) {
  return (
    <button className="bg-my-green-600 w-full rounded-md p-4 font-semibold text-white">
      {children}
    </button>
  );
}
