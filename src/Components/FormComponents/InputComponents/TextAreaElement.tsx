import type { ReactNode } from "react";

type TextAreaElementProps = {
  children: ReactNode;
  name: string;
};

export default function TextAreaElement({
  children,
  name,
}: TextAreaElementProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name}>
        {children} <span className="text-green-600">*</span>
      </label>
      <textarea
        name={name}
        id={name}
        className="border-my-grey-500 text-my-grey-900 outline-my-green-600 h-40 rounded-md border p-2 outline-0 focus:outline-1"
      ></textarea>
    </div>
  );
}
