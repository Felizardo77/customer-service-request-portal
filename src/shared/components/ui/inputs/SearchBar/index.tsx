import { twMerge } from "tailwind-merge";
import Input from "../Input";
import { ComponentProps, forwardRef } from "react";
import { CiSearch } from "react-icons/ci";
import AppButton from "../../AppButton";

type SearchBarProps = ComponentProps<typeof Input> & {
  className?: string;
  onSearchClick?: () => void;
};

const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, onSearchClick, ...props }, ref) => {
    return (
      <div
        className={twMerge(
          `w-full flex gap-3 items-center bg-muted rounded-full p-2 px-3 dark:border dark:border-border`,
          className,
        )}
      >
        <AppButton
          className="p-0 w-fit h-fit bg-transparent text-foreground"
          variant={"secondary"}
          onClick={onSearchClick}
        >
          <CiSearch size={20} />
        </AppButton>
        <Input
          {...props}
          ref={ref}
          type="text"
          classNameInput="border-none p-0"
          placeholder={props.placeholder ?? "Pesquisar..."}
        />
      </div>
    );
  },
);

SearchBar.displayName = "SearchBar";

export default SearchBar;
