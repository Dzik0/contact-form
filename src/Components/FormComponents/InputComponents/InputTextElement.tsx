import type { ReactNode } from "react";

type InputTextElementProps = {
  children: ReactNode;
  name: string;
  type: "text" | "email";
  error?: boolean;
  onChange: (e: any) => void;
  value: string;
};

export default function InputTextElement({
  children,
  name,
  type,
  error,
  value,
  onChange,
}: InputTextElementProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-my-grey-900">
        {children} <span className="text-green-600">*</span>
      </label>
      <input
        className="border-my-grey-500 text-my-grey-900 outline-my-green-600 rounded-md border p-2 px-4 outline-0 focus:outline-1"
        type={type}
        name={name}
        id={name}
        onChange={onChange}
        value={value}
      />
      {error && <p className="text-my-red text-xs">This field is required!</p>}
    </div>
  );
}
