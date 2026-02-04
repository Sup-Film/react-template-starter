import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Stepper } from "@/components/ui/stepper";
import { FileUploadZone } from "@/components/ui/file-upload-zone";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

const STEPS = ["Upload Files", "Configure Embedding", "Review & Create"];

interface FormData {
  name: string;
  description: string;
  files: File[];
  embeddingModel: string;
  chunkSize: number;
  chunkOverlap: number;
}

const initialFormData: FormData = {
  name: "",
  description: "",
  files: [],
  embeddingModel: "text-embedding-3-large",
  chunkSize: 1024,
  chunkOverlap: 128,
};

/**
 * Step 1: Upload files and basic metadata
 */
function Step1({
  data,
  onUpdate,
}: {
  data: FormData;
  onUpdate: (updates: Partial<FormData>) => void;
}): React.ReactElement {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="kb-name" className="text-sm font-medium">
            Knowledge Base Name
          </label>
          <Input
            id="kb-name"
            value={data.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="e.g., Product Documentation"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="kb-desc" className="text-sm font-medium">
            Description
          </label>
          <Input
            id="kb-desc"
            value={data.description}
            onChange={(e) => onUpdate({ description: e.target.value })}
            placeholder="Brief description of what this knowledge base contains"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Documents</label>
        <FileUploadZone
          files={data.files}
          onFilesSelect={(files) => onUpdate({ files })}
          maxSizeMB={25}
          maxFiles={20}
        />
      </div>
    </div>
  );
}

/**
 * Step 2: Configure embedding settings
 */
function Step2({
  data,
  onUpdate,
}: {
  data: FormData;
  onUpdate: (updates: Partial<FormData>) => void;
}): React.ReactElement {
  const embeddingModels = [
    {
      id: "text-embedding-3-large",
      name: "text-embedding-3-large",
      provider: "OpenAI",
      dimensions: 3072,
    },
    {
      id: "text-embedding-3-small",
      name: "text-embedding-3-small",
      provider: "OpenAI",
      dimensions: 1536,
    },
    {
      id: "voyage-large-2",
      name: "voyage-large-2",
      provider: "Voyage AI",
      dimensions: 1536,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <label className="text-sm font-medium">Embedding Model</label>
        <div className="grid gap-3 sm:grid-cols-2">
          {embeddingModels.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => onUpdate({ embeddingModel: model.id })}
              className={`rounded-lg border p-4 text-left transition-all ${
                data.embeddingModel === model.id
                  ? "border-admin-primary bg-admin-primary/5"
                  : "border-border hover:border-admin-primary/50"
              }`}
            >
              <p className="font-medium">{model.name}</p>
              <p className="text-sm text-muted-foreground">
                {model.provider} • {model.dimensions} dims
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="chunk-size" className="text-sm font-medium">
            Chunk Size (tokens)
          </label>
          <Input
            id="chunk-size"
            type="number"
            value={data.chunkSize}
            onChange={(e) =>
              onUpdate({ chunkSize: parseInt(e.target.value, 10) })
            }
            min={256}
            max={8192}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="chunk-overlap" className="text-sm font-medium">
            Chunk Overlap (tokens)
          </label>
          <Input
            id="chunk-overlap"
            type="number"
            value={data.chunkOverlap}
            onChange={(e) =>
              onUpdate({ chunkOverlap: parseInt(e.target.value, 10) })
            }
            min={0}
            max={512}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Step 3: Review and confirm
 */
function Step3({ data }: { data: FormData }): React.ReactElement {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <h3 className="font-medium">Summary</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium">{data.name || "-"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Description</dt>
            <dd className="max-w-xs truncate font-medium">
              {data.description || "-"}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Files</dt>
            <dd className="font-medium">{data.files.length} document(s)</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Embedding Model</dt>
            <dd className="font-medium">{data.embeddingModel}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Chunk Size</dt>
            <dd className="font-medium">{data.chunkSize} tokens</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Chunk Overlap</dt>
            <dd className="font-medium">{data.chunkOverlap} tokens</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-lg border border-admin-success/30 bg-admin-success/5 p-4">
        <p className="text-sm text-admin-success">
          <Check className="mr-2 inline size-4" />
          Ready to create! The knowledge base will be indexed automatically.
        </p>
      </div>
    </div>
  );
}

/**
 * Create Knowledge wizard page with 3 steps
 */
export function CreateKnowledgePage(): React.ReactElement {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = React.useState(0);
  const [formData, setFormData] = React.useState<FormData>(initialFormData);

  function updateFormData(updates: Partial<FormData>): void {
    setFormData((prev) => ({ ...prev, ...updates }));
  }

  function handleNext(): void {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - submit
      console.log("Creating knowledge base:", formData);
      navigate({ to: "/admin/knowledge" });
    }
  }

  function handleBack(): void {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate({ to: "/admin/knowledge" });
    }
  }

  // Validation for each step
  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0:
        return formData.name.length > 0 && formData.files.length > 0;
      case 1:
        return formData.embeddingModel.length > 0;
      case 2:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Create Knowledge Base
        </h1>
        <p className="text-muted-foreground">
          Configure your knowledge base for RAG retrieval
        </p>
      </div>

      {/* Stepper */}
      <Stepper
        steps={STEPS}
        currentStep={currentStep}
        onStepClick={(step) => setCurrentStep(step)}
      />

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{STEPS[currentStep]}</CardTitle>
          <CardDescription>
            {currentStep === 0 &&
              "Upload documents and provide basic information"}
            {currentStep === 1 &&
              "Choose your embedding model and chunking settings"}
            {currentStep === 2 && "Review your settings before creating"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 0 && (
            <Step1 data={formData} onUpdate={updateFormData} />
          )}
          {currentStep === 1 && (
            <Step2 data={formData} onUpdate={updateFormData} />
          )}
          {currentStep === 2 && <Step3 data={formData} />}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack}>
          <ArrowLeft className="mr-2 size-4" />
          {currentStep === 0 ? "Cancel" : "Back"}
        </Button>
        <Button onClick={handleNext} disabled={!canProceed()}>
          {currentStep === STEPS.length - 1 ? (
            <>
              <Check className="mr-2 size-4" />
              Create
            </>
          ) : (
            <>
              Next
              <ArrowRight className="ml-2 size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export default CreateKnowledgePage;
