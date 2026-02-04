import React from "react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { AIServiceCard, type AIService } from "@/features/admin/components";
import { Plus, Grid3X3, List } from "lucide-react";

// Mock data for demo
const mockServices: AIService[] = [
  {
    id: "1",
    name: "GPT-4 Chat Assistant",
    description:
      "Conversational AI service for customer support and general inquiries",
    model: "gpt-4-turbo",
    provider: "OpenAI",
    version: "1.2.0",
    status: "online",
    requestsToday: 12450,
    avgResponseTime: 245,
  },
  {
    id: "2",
    name: "Document Summarizer",
    description:
      "Summarizes long documents into concise key points using Claude",
    model: "claude-3-opus",
    provider: "Anthropic",
    version: "2.1.0",
    status: "online",
    requestsToday: 3210,
    avgResponseTime: 890,
  },
  {
    id: "3",
    name: "Code Assistant",
    description: "Helps developers write, review, and debug code",
    model: "gpt-4-turbo",
    provider: "OpenAI",
    version: "1.0.5",
    status: "degraded",
    requestsToday: 8920,
    avgResponseTime: 320,
  },
  {
    id: "4",
    name: "Image Generator",
    description: "Creates images from text descriptions using DALL-E 3",
    model: "dall-e-3",
    provider: "OpenAI",
    version: "1.0.0",
    status: "offline",
    requestsToday: 0,
    avgResponseTime: 0,
  },
];

type ViewMode = "grid" | "list";

/**
 * Gen AI Services page with search, view toggle, and service cards grid
 */
export function ServicesPage(): React.ReactElement {
  const [search, setSearch] = React.useState("");
  const [viewMode, setViewMode] = React.useState<ViewMode>("grid");

  // Filter services based on search
  const filteredServices = mockServices.filter(
    (service) =>
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase()) ||
      service.model.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Gen AI Services
          </h1>
          <p className="text-muted-foreground">
            Manage and monitor your AI service endpoints
          </p>
        </div>
        <Button>
          <Plus className="mr-2 size-4" />
          New Service
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search services..."
          className="sm:max-w-xs"
        />

        {/* View Toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-border p-1">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("grid")}
            className="h-8 px-3"
          >
            <Grid3X3 className="size-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="h-8 px-3"
          >
            <List className="size-4" />
          </Button>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredServices.length} of {mockServices.length} services
      </p>

      {/* Services Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col gap-4"
        }
      >
        {filteredServices.map((service) => (
          <AIServiceCard
            key={service.id}
            service={service}
            onClick={() => console.log("Open service:", service.id)}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-lg font-medium">No services found</p>
          <p className="text-muted-foreground">
            Try adjusting your search or create a new service
          </p>
          <Button className="mt-4">
            <Plus className="mr-2 size-4" />
            Create Service
          </Button>
        </div>
      )}
    </div>
  );
}

export default ServicesPage;
