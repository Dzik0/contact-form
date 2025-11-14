import type { ReactNode } from "react";
import check from "/icon-checkbox-check.svg";

type InputCheckboxElementProps = {
  children: ReactNode;
  name: string;
  error?: boolean;
  onChange: (e: any) => void;
  selectedValue: boolean;
};

export default function InputCheckboxElement({
  children,
  name,
  error,
  onChange,
  selectedValue,
}: InputCheckboxElementProps) {
  return (
    <div>
      <div className="relative flex flex-row gap-5">
        <input
          type="checkbox"
          name={name}
          id={name}
          className="peer"
          onChange={onChange}
          checked={selectedValue}
        />
        <div className="absolute top-px left-0 hidden w-4 peer-checked:block">
          <img src={check} alt="checkmark" />
        </div>
        <label htmlFor={name} className="text-sm">
          {children}
          <span className="ml-2 text-green-600">*</span>
        </label>
      </div>
      {error && <p className="text-my-red text-xs">This field is required!</p>}
    </div>
  );
}
