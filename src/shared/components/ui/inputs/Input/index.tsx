import { Box } from "@radix-ui/themes";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface InputProps extends ComponentPropsWithoutRef<"input"> {
  label?: string;
  classNameBox?: string;
  classNameInput?: string;
  variant?: "default" | "ghost";
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      classNameBox,
      classNameInput,
      variant = "default",
      ...props
    },
    ref,
  ) => {
    const ghostStyles =
      "bg-muted/60 border-1 text-muted-foreground border-border cursor-default focus:border-border focus:bg-transparent";
    const defaultStyles =
      "bg-none bg-transparent dark:bg-muted/20 border-1 border-border focus-within:border-primary";

    return (
      <Box
        className={twMerge(`flex flex-col  gap-1 w-full`, `${classNameBox}`)}
      >
        {label && (
          <label
            className={`text-sm font-light flex items-center gap-2 ${
              variant === "ghost" ? "text-foreground/70" : "text-foreground"
            }`}
          >
            {label} {props.required && <span className="text-red-500">*</span>}
          </label>
        )}
        <input
          {...props}
          ref={ref}
          className={twMerge(
            "w-full p-2 rounded-md outline-none transition",
            `${variant === "ghost" ? ghostStyles : defaultStyles}`,
            `${classNameInput}`,
          )}
        />
      </Box>
    );
  },
);

Input.displayName = "Input";

export default Input;
