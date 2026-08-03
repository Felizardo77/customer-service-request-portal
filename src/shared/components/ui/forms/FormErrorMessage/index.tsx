import { twMerge } from "tailwind-merge";

interface FormErrorMessageProps {
  message?: string;
  className?: string;
}

export default function FormErrorMessage({
  message,
  className,
}: FormErrorMessageProps) {
  return (
    <>
      {message && (
        <p
          className={twMerge(
            "text-sm font-medium text-destructive mt-1",
            className,
          )}
        >
          {message}
        </p>
      )}
    </>
  );
}
