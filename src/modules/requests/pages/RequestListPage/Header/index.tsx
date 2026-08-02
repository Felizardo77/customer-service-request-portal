"use client";
import { ServicesRequestsFiltersDialog } from "@/modules/requests/components/ui/dialogs/ServiceRequestFilterDialog";
import { requestSortItems } from "@/modules/requests/constants/requestSortItems";
import { useServiceRequestsSort } from "@/modules/requests/hooks/filters/useServiceRequestSorting";
import AppButton from "@/shared/components/ui/AppButton";
import SearchBar from "@/shared/components/ui/inputs/SearchBar";
import AppSelect from "@/shared/components/ui/inputs/Select";
import { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";

interface ServiceRequestsPageHeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export default function ServiceRequestsPageHeader({
  searchValue,
  onSearchChange,
}: ServiceRequestsPageHeaderProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [openForm, setOpenForm] = useState<boolean>(false);
  const [openFilters, setOpenFilters] = useState<boolean>(false);
  const { sort, setSort } = useServiceRequestsSort();

  useEffect(() => {
    if (!searchInputRef.current) return;
    if (searchInputRef.current.value !== searchValue) {
      searchInputRef.current.value = searchValue;
    }
  }, [searchValue]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between flex-col md:flex-row gap-2">
        <div className="flex items-center gap-2">
          <SearchBar
            placeholder="Pesquisar pedidos de assistência..."
            className="rounded-md h-8 flex items-center w-full md:max-w-md"
            defaultValue={searchValue}
            ref={searchInputRef}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onSearchChange(e.target.value)
            }
          />
          <AppButton
            title="Aplicar filtros"
            className="hover:text-primary hover:bg-transparent p-3 hover:border-primary transition-all duration-150 hidden cursor-pointer md:flex bg-transparent border shadow-none"
            variant="outline"
            onClick={() => setOpenFilters(true)}
          >
            <FaFilter />
          </AppButton>
          <AppSelect
            placeholder="Ordenar por data de criação"
            items={requestSortItems}
            value={sort}
            containerClassName="hidden md:block"
            triggerClassName="py-0"
            onValueChange={(value) => setSort(value as typeof sort)}
          />
        </div>

        <div className="flex items-center gap-3">
          <AppButton
            title="Aplicar filtros"
            className="hover:text-primary hover:bg-transparent p-3 hover:border-primary transition-all duration-150 md:hidden cursor-pointer flex bg-transparent border shadow-none"
            variant="outline"
            onClick={() => setOpenFilters(true)}
          >
            <FaFilter />
          </AppButton>
          <AppSelect
            placeholder="Ordenar por data de criação"
            items={requestSortItems}
            value={sort}
            containerClassName="md:hidden block"
            triggerClassName="py-0"
            onValueChange={(value) => setSort(value as typeof sort)}
          />
          <AppButton
            title="Novo pedido"
            className="p-3"
            onClick={() => setOpenForm(true)}
          >
            <IoAdd /> New request
          </AppButton>
        </div>
      </div>
      {/* <CreateCategorySheet open={openForm} setOpen={setOpenForm} /> */}
      <ServicesRequestsFiltersDialog
        onOpenChange={setOpenFilters}
        open={openFilters}
      />
    </div>
  );
}
