import { Textarea } from "@/shared/shadcn/components/ui/textarea";
import { Box } from "@radix-ui/themes";
import { ComponentPropsWithoutRef, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface TextAreaProps extends ComponentPropsWithoutRef<"textarea"> {
  label?: string;
  classNameBox?: string;
  classNameInput?: string;
  variant?: "default" | "ghost";
}

const AppTextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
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
      "bg-transparent opacity-70 border-1 border-border text-gray-600 cursor-default focus:border-border-accent focus:bg-transparent";
    const defaultStyles =
      "bg-none bg-transparent dark:bg-muted/20 border-1 border-border focus-within:border-primary";

    return (
      <Box
        className={twMerge(`flex flex-col  gap-1 w-full`, `${classNameBox}`)}
      >
        {label && (
          <label
            className={`text-sm font-light flex items-center gap-2 ${
              variant === "ghost" ? "text-foreground/50" : "text-foreground"
            }`}
          >
            {label} {props.required && <span className="text-red-500">*</span>}
          </label>
        )}
        <Textarea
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

AppTextArea.displayName = "Input";

export default AppTextArea;
