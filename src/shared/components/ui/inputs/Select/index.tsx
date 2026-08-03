"use client";

import { ComponentProps } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/shadcn/components/ui/select";
import { Label } from "@/shared/shadcn/components/ui/label";
import { twMerge } from "tailwind-merge";

export type SelectItemType = {
  value: string | number | undefined;
  label?: string;
  icon?: string;
};

type AppSelectProps = ComponentProps<typeof Select> & {
  items?: SelectItemType[] | null;
  label?: string;
  placeholder?: string;
  triggerClassName?: string;
  contentClassName?: string;
  containerClassName?: string;
};
export default function AppSelect({
  items,
  label,
  placeholder = "Selecione...",
  triggerClassName,
  contentClassName,
  containerClassName,
  children,
  value,
  ...props
}: AppSelectProps) {
  const normalizedValue =
    value !== undefined && value !== null && value !== ""
      ? String(value)
      : undefined;

  return (
    <div className={twMerge("flex flex-col gap-1", containerClassName)}>
      {label && (
        <span className="flex gap-2">
          <Label className="text-sm font-light">{label}</Label>{" "}
          {props.required && <span className="text-destructive">*</span>}
        </span>
      )}

      <Select
        {...props}
        value={normalizedValue}
        onValueChange={props.onValueChange}
      >
        <SelectTrigger
          className={twMerge(
            "w-full py-5 border rounded-md shadow-none",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent
          className={twMerge("max-h-75 overflow-y-auto", contentClassName)}
        >
          {items
            ? items.map((item: SelectItemType) => (
                <SelectItem
                  key={String(item.value)}
                  value={String(item.value)}
                  className="flex items-center"
                >
                  {item.label}
                </SelectItem>
              ))
            : children}
        </SelectContent>
      </Select>
    </div>
  );
}
