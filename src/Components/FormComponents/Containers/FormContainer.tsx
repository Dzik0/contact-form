import type { ReactNode } from "react";

type FormContainerProps = {
  children: ReactNode;
  handleData: (formData: FormData) => void;
};

export default function FormContainer({
  children,
  handleData,
}: FormContainerProps) {
  return (
    <form action={handleData} className="flex flex-col gap-6">
      {children}
    </form>
  );
}
