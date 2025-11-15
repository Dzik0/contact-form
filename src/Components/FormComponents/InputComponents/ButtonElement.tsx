import type { ReactNode } from "react";

type ButtonElementProps = {
  children: ReactNode;
};

export default function ButtonElement({ children }: ButtonElementProps) {
  return (
    <button className="bg-my-green-600 w-full cursor-pointer rounded-md p-4 font-semibold text-white hover:opacity-90">
      {children}
    </button>
  );
}
