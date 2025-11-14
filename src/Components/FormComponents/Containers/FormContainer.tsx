import type { ReactNode } from "react";

type FormContainerProps = {
  children: ReactNode;
  handleData: () => void;
};

export default function FormContainer({
  children,
  handleData,
}: FormContainerProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log(Object.fromEntries(formData));
        handleData();
      }}
      className="flex flex-col gap-6"
    >
      {children}
    </form>
  );
}
