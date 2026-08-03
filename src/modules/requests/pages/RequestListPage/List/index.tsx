/* eslint-disable @typescript-eslint/no-explicit-any */

import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import OffsetDataTable from "@/shared/components/ui/Table/OffsetDataTable";
import { Skeleton } from "@/shared/shadcn/components/ui/skeleton";
import { ServiceRequestsColumns } from "./Columns/RequestListColumns";
import { ListMetadata } from "@/shared/@types/ListMetadata";

interface ServiceRequestsListProps {
  requests: ServiceRequest[];
  isLoading?: boolean;
  meta ?: ListMetadata;
  onPageChange: (page: number) => void;
}

export default function ServiceRequestsList({
  requests,
  isLoading,
  onPageChange,
  meta,
}: ServiceRequestsListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center">
        <Skeleton className="w-full h-[80vh]" />
      </div>
    );
  }

  return (
    <div>
      <OffsetDataTable<ServiceRequest, any>
        columns={ServiceRequestsColumns}
        data={requests}
        pageSize={meta?.pageSize}
        manualPagination
        pageIndex={(meta?.page ?? 1) - 1}
        totalPages={meta?.totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
