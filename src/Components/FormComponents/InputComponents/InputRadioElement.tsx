import { type ReactNode } from "react";

type InputRadioElementProps = {
  children: ReactNode;
  name: string;
  id: string;
  onChange: (e: any) => void;
  selectedValue: string;
};

export default function InputRadioElement({
  children,
  name,
  id,
  onChange,
  selectedValue,
}: InputRadioElementProps) {
  const checked = selectedValue === id;

  return (
    <div className="relative md:basis-1/2">
      <input
        type="radio"
        name={name}
        id={id}
        value={id}
        className="peer hidden"
        onChange={onChange}
        checked={checked}
      />
      <div className="peer-checked:bg-my-green-600 absolute top-1/2 left-[19px] h-3 w-3 -translate-y-1/2 rounded-[50%]"></div>
      <label
        htmlFor={id}
        className="border-my-grey-500 peer-checked:bg-my-green-200 flex items-center gap-2 rounded-md border p-2 px-4"
      >
        <div className="border-my-grey-500 relative h-4 w-4 rounded-[50%] border"></div>
        <span className="text-my-grey-900">{children}</span>
      </label>
    </div>
  );
}

//FIX THIS RADIO INPUT ON CHECKED

// <div className="bg-my-green-600 absolute top-1/2 left-1/2 h-2 w-2 -translate-1/2 rounded-[50%]"></div>
//      <div className="border-my-grey-500 relative h-4 w-4 rounded-[50%] border "></div>
