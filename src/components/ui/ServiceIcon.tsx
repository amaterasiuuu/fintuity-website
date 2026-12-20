import {
  Calculator,
  Building2,
  FileSpreadsheet,
  Globe2,
  Users,
} from "lucide-react";
import type { ServiceIconKey } from "@/types";

export function ServiceIcon({
  icon,
  className,
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  switch (icon) {
    case "accounting":
      return <Calculator className={className} />;
    case "payroll":
      return <Users className={className} />;
    case "corporate":
      return <Building2 className={className} />;
    case "taxation":
      return <FileSpreadsheet className={className} />;
    case "ngoab":
      return <Globe2 className={className} />;
  }
}
