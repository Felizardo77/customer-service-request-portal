import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { FaCircleCheck } from "react-icons/fa6";
import { MdOutlineError } from "react-icons/md";
import { Button } from "@/shared/shadcn/components/ui/button";

type ButtonState = "success" | "error";
type ButtonStateStyle = Record<ButtonState, string>;

type buttonProps = ComponentProps<typeof Button> & {
  state?: ButtonState;
  className?: string;
  children?: React.ReactNode;
};

export default function AppButton({
  className,
  state,
  children,
  ...props
}: buttonProps) {
  const stateStyles: ButtonStateStyle = {
    success: "bg-green-600 hover:bg-green-700",
    error: "bg-destructive hover:bg-destructive/90",
  };

  const icons = {
    success: <FaCircleCheck />,
    error: <MdOutlineError />,
  };

  const resolvedState = state as ButtonState | undefined;

  return (
    <Button
      {...props}
      className={twMerge(
        "cursor-pointer flex items-center gap-2 py-5",
        resolvedState ? stateStyles[resolvedState] : undefined,
        className,
      )}
    >
      {resolvedState ? icons[resolvedState] : null}
      {children}
    </Button>
  );
}
