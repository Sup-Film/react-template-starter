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
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { BookOpen, MoreHorizontal, FileText, Calendar } from "lucide-react";

type KnowledgeStatus = "ready" | "indexing" | "error";

export interface KnowledgeBase {
  id: string;
  name: string;
  description: string;
  documentCount: number;
  chunkCount: number;
  embeddingModel: string;
  status: KnowledgeStatus;
  progress?: number;
  lastUpdated: string;
}

interface KnowledgeCardProps {
  knowledge: KnowledgeBase;
  onClick?: () => void;
}

const statusConfig: Record<
  KnowledgeStatus,
  { label: string; className: string }
> = {
  ready: {
    label: "Ready",
    className: "bg-admin-success/10 text-admin-success border-admin-success/30",
  },
  indexing: {
    label: "Indexing",
    className:
      "bg-admin-secondary/10 text-admin-secondary border-admin-secondary/30",
  },
  error: {
    label: "Error",
    className: "bg-destructive/10 text-destructive border-destructive/30",
  },
};

/**
 * Card component for displaying a knowledge base
 * 3-zone layout: Header (icon + title + status), Content (metrics), Footer (actions)
 */
export function KnowledgeCard({
  knowledge,
  onClick,
}: KnowledgeCardProps): React.ReactElement {
  const status = statusConfig[knowledge.status];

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
          <div className="flex size-10 items-center justify-center rounded-lg bg-admin-secondary/10">
            <BookOpen className="size-5 text-admin-secondary" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold">
              {knowledge.name}
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              {knowledge.embeddingModel}
            </p>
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
          {knowledge.description}
        </p>

        {/* Indexing Progress */}
        {knowledge.status === "indexing" &&
          knowledge.progress !== undefined && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Indexing documents...</span>
                <span>{knowledge.progress}%</span>
              </div>
              <Progress value={knowledge.progress} className="h-1.5" />
            </div>
          )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 pt-2 text-sm">
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Documents</p>
              <p className="font-semibold">
                {knowledge.documentCount.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground">Last updated</p>
              <p className="font-semibold">{knowledge.lastUpdated}</p>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Footer Zone */}
      <CardFooter className="gap-2 border-t pt-4">
        <Button variant="ghost" size="sm" className="flex-1">
          View Details
        </Button>
        <Button variant="ghost" size="icon" className="size-8">
          <MoreHorizontal className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default KnowledgeCard;
