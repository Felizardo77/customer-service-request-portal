import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/shared/shadcn/components/ui/breadcrumb";
import { Link } from "react-router-dom";
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onClickItem?: (label: string) => void;
}

export default function BreadcrumbComponent({ items }: BreadcrumbProps) {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item) => (
            <div className="flex items-center" key={item.label}>
              <BreadcrumbItem>
                <Link
                  to={`${item.href}`}
                  className="cursor-pointer hover:underline"
                >
                  {item.label}
                </Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </div>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
