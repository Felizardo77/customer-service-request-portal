"use client";

import { Button } from "@/shared/shadcn/components/ui/button";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Generates pagination array
  const getPages = () => {
    const pages: (number | string)[] = [];
    const baseRange = 1; 

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        (i >= currentPage - baseRange && i <= currentPage + baseRange)
      ) {
        pages.push(i);
      } else if (
        pages[pages.length - 1] !== "..."
      ) {
        pages.push("...");
      }
    }
    return pages;
  };

  return (
    <div className="flex gap-1.5 mt-6">
      {/* <- */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || disabled}
        className="w-7 h-7"
      >
        <GoChevronLeft className="h-4 w-4" />
      </Button>

      {/* page numbers */}
      {getPages().map((page, index) => {
        if (page === "...") {
          return (
            <span key={`dots-${index}`} className="w-7 text-center text-muted-foreground text-sm select-none">
              ...
            </span>
          );
        }

        return (
          <Button
            key={`page-${page}`}
            variant={currentPage === page ? "default" : "outline"}
            onClick={() => onPageChange(page as number)}
            disabled={disabled}
            className="w-7 h-7 font-normal text-sm"
          >
            {page}
          </Button>
        );
      })}

      {/* Next -> */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || disabled}
        className="w-7 h-7"
      >
        <GoChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}