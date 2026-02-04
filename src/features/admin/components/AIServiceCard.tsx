import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Bot, MoreHorizontal, ExternalLink } from "lucide-react";

type ServiceStatus = "online" | "offline" | "degraded";

export interface AIService {
  id: string;
  name: string;
  description: string;
  model: string;
  provider: string;
  version: string;
  status: ServiceStatus;
  requestsToday: number;
  avgResponseTime: number;
}

interface AIServiceCardProps {
  service: AIService;
  onClick?: () => void;
}

const statusConfig: Record<
  ServiceStatus,
  { label: string; className: string }
> = {
  online: {
    label: "Online",
    className: "bg-admin-success/10 text-admin-success border-admin-success/30",
  },
  offline: {
    label: "Offline",
    className: "bg-destructive/10 text-destructive border-destructive/30",
  },
  degraded: {
    label: "Degraded",
    className: "bg-admin-accent/10 text-admin-accent border-admin-accent/30",
  },
};

/**
 * Card component for displaying an AI service
 * 3-zone layout: Header (icon + title + status), Content (metrics), Footer (actions)
 */
export function AIServiceCard({
  service,
  onClick,
}: AIServiceCardProps): React.ReactElement {
  const status = statusConfig[service.status];

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-luxury hover:border-admin-primary/30",
      )}
      onClick={onClick}
    >
      {/* Header Zone */}
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-admin-primary/10">
            <Bot className="size-5 text-admin-primary" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold">
              {service.name}
            </CardTitle>
            <p className="text-xs text-muted-foreground">{service.provider}</p>
          </div>
        </div>
        <Badge
          className={cn(
            "border text-xs font-medium normal-case tracking-normal",
            status.className,
          )}
        >
          {status.label}
        </Badge>
      </CardHeader>

      {/* Content Zone */}
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {service.description}
        </p>

        {/* Model Info */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant="outline"
            className="text-xs font-normal normal-case tracking-normal"
          >
            {service.model}
          </Badge>
          <Badge
            variant="outline"
            className="text-xs font-normal normal-case tracking-normal"
          >
            v{service.version}
          </Badge>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-3 pt-2 text-sm">
          <div>
            <p className="text-muted-foreground">Today</p>
            <p className="font-semibold">
              {service.requestsToday.toLocaleString()} req
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Avg latency</p>
            <p className="font-semibold">{service.avgResponseTime}ms</p>
          </div>
        </div>
      </CardContent>

      {/* Footer Zone */}
      <CardFooter className="gap-2 border-t pt-4">
        <Button variant="ghost" size="sm" className="flex-1">
          <ExternalLink className="mr-1 size-3" />
          Open
        </Button>
        <Button variant="ghost" size="icon" className="size-8">
          <MoreHorizontal className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AIServiceCard;
