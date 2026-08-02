import React, { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/shared/shadcn/components/ui/dialog";
import { X } from "lucide-react";

export type BaseDialogProps = {
  trigger?: React.ReactNode;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showClose?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASSES: Record<string, string> = {
  sm: "!max-w-md",
  md: "!max-w-2xl",
  lg: "!max-w-4xl",
};

export default function BaseDialog({
  trigger,
  children,
  title,
  description,
  footer,
  open: controlledOpen,
  onOpenChange,
  showClose = true,
  size = "md",
  className = "",
}: BaseDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = typeof controlledOpen === "boolean";
  const open = isControlled ? (controlledOpen as boolean) : internalOpen;
  const setOpen = (val: boolean) => {
    if (isControlled) {
      onOpenChange?.(val);
    } else {
      setInternalOpen(val);
      onOpenChange?.(val);
    }
  };

  const contentClass = `${SIZE_CLASSES[size]} w-full rounded-2xl p-0 overflow-hidden ${className}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}

      <DialogContent className={contentClass + " border-none rounded-md"}>
        <div className="relative bg-background p-6">
          <DialogHeader className="text-left">
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          {showClose ? (
            <DialogClose asChild>
              <button
                aria-label="Fechar"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-sm opacity-80 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            </DialogClose>
          ) : null}

          <div className="mt-2">{children}</div>
        </div>

        {/* Footer */}
        {footer ? (
          <DialogFooter className="bg-background px-8 pb-8 flex justify-end gap-2">
            {footer}
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
