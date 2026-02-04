import React from "react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { KnowledgeCard, type KnowledgeBase } from "@/features/admin/components";
import { Plus, Filter } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

// Mock data for demo
const mockKnowledge: KnowledgeBase[] = [
  {
    id: "1",
    name: "Product Documentation",
    description:
      "Technical documentation for all products including guides and API references",
    documentCount: 342,
    chunkCount: 12450,
    embeddingModel: "text-embedding-3-large",
    status: "ready",
    lastUpdated: "2 hours ago",
  },
  {
    id: "2",
    name: "Customer Support FAQs",
    description:
      "Frequently asked questions and support articles for customers",
    documentCount: 128,
    chunkCount: 4320,
    embeddingModel: "text-embedding-3-small",
    status: "ready",
    lastUpdated: "1 day ago",
  },
  {
    id: "3",
    name: "Legal Documents",
    description:
      "Terms of service, privacy policies, and compliance documentation",
    documentCount: 45,
    chunkCount: 1890,
    embeddingModel: "text-embedding-3-large",
    status: "indexing",
    progress: 67,
    lastUpdated: "Indexing...",
  },
  {
    id: "4",
    name: "Training Materials",
    description: "Internal training resources and onboarding documentation",
    documentCount: 89,
    chunkCount: 0,
    embeddingModel: "text-embedding-3-small",
    status: "error",
    lastUpdated: "Failed",
  },
];

/**
 * Knowledge bases list page with search and create button
 */
export function KnowledgePage(): React.ReactElement {
  const [search, setSearch] = React.useState("");
  const navigate = useNavigate();

  // Filter knowledge bases based on search
  const filteredKnowledge = mockKnowledge.filter(
    (kb) =>
      kb.name.toLowerCase().includes(search.toLowerCase()) ||
      kb.description.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Knowledge Bases
          </h1>
          <p className="text-muted-foreground">
            Manage your RAG knowledge bases and document embeddings
          </p>
        </div>
        <Button onClick={() => navigate({ to: "/admin/knowledge/create" })}>
          <Plus className="mr-2 size-4" />
          Create Knowledge
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search knowledge bases..."
          className="sm:max-w-xs"
        />
        <Button variant="outline" size="sm">
          <Filter className="mr-2 size-4" />
          Filter
        </Button>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        {filteredKnowledge.length} knowledge base
        {filteredKnowledge.length !== 1 ? "s" : ""}
      </p>

      {/* Knowledge Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredKnowledge.map((kb) => (
          <KnowledgeCard
            key={kb.id}
            knowledge={kb}
            onClick={() => console.log("Open knowledge:", kb.id)}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredKnowledge.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-lg font-medium">No knowledge bases found</p>
          <p className="text-muted-foreground">
            Try adjusting your search or create a new knowledge base
          </p>
          <Button
            className="mt-4"
            onClick={() => navigate({ to: "/admin/knowledge/create" })}
          >
            <Plus className="mr-2 size-4" />
            Create Knowledge Base
          </Button>
        </div>
      )}
    </div>
  );
}

export default KnowledgePage;
