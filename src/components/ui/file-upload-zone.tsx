import * as React from "react";
import { cn } from "@/lib/utils";
import { Upload, FileText, X, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface FileUploadZoneProps {
  /** Accepted file formats (e.g., ['pdf', 'docx', 'txt']) */
  acceptedFormats?: string[];
  /** Maximum file size in MB */
  maxSizeMB?: number;
  /** Maximum number of files */
  maxFiles?: number;
  /** Called when files are dropped or selected */
  onFilesSelect: (files: File[]) => void;
  /** Currently selected files */
  files?: File[];
  /** Upload progress (0-100) per file */
  progress?: Record<string, number>;
  /** Error message */
  error?: string;
  /** Optional className */
  className?: string;
}

interface FileItemProps {
  file: File;
  progress?: number;
  onRemove: () => void;
}

/**
 * Renders a single file item with progress
 */
function FileItem({
  file,
  progress,
  onRemove,
}: FileItemProps): React.ReactElement {
  const isUploading = progress !== undefined && progress < 100;

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
      <FileText className="size-5 shrink-0 text-admin-primary" />
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium">{file.name}</p>
        <p className="text-xs text-muted-foreground">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
        {isUploading && <Progress value={progress} className="mt-2 h-1" />}
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
        aria-label={`Remove ${file.name}`}
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

/**
 * Drag and drop file upload zone with progress indicators
 *
 * @example
 * ```tsx
 * <FileUploadZone
 *   acceptedFormats={['pdf', 'docx', 'txt']}
 *   maxSizeMB={10}
 *   maxFiles={5}
 *   onFilesSelect={(files) => handleUpload(files)}
 *   files={selectedFiles}
 *   progress={uploadProgress}
 * />
 * ```
 */
export function FileUploadZone({
  acceptedFormats = [
    "pdf",
    "csv",
    "docx",
    "xlsx",
    "txt",
    "md",
    "jpeg",
    "jpg",
    "png",
  ],
  maxSizeMB = 25,
  maxFiles = 10,
  onFilesSelect,
  files = [],
  progress = {},
  error,
  className,
}: FileUploadZoneProps): React.ReactElement {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const acceptString = acceptedFormats.map((f) => `.${f}`).join(",");

  function handleDragOver(e: React.DragEvent): void {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave(e: React.DragEvent): void {
    e.preventDefault();
    setIsDragOver(false);
  }

  function handleDrop(e: React.DragEvent): void {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    onFilesSelect(droppedFiles);
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>): void {
    const selectedFiles = Array.from(e.target.files ?? []);
    onFilesSelect(selectedFiles);
    // Reset input so same file can be selected again
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function handleRemoveFile(index: number): void {
    const newFiles = files.filter((_, i) => i !== index);
    onFilesSelect(newFiles);
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all duration-200",
          isDragOver
            ? "border-admin-primary bg-admin-primary/5 scale-[1.02]"
            : "border-border hover:border-admin-primary/50 hover:bg-muted/50",
          error && "border-destructive bg-destructive/5",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={acceptString}
          multiple={maxFiles > 1}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "flex size-14 items-center justify-center rounded-xl transition-colors",
              isDragOver ? "bg-admin-primary/20" : "bg-muted",
            )}
          >
            <Upload
              className={cn(
                "size-6 transition-colors",
                isDragOver ? "text-admin-primary" : "text-muted-foreground",
              )}
            />
          </div>

          <div>
            <p className="font-medium">
              {isDragOver
                ? "Drop files here"
                : "Drag & drop files or click to browse"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Supported formats: {acceptedFormats.join(", ")}
            </p>
            <p className="text-xs text-muted-foreground">
              Max {maxSizeMB}MB per file, up to {maxFiles} files
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Selected Files */}
      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">
            Selected files ({files.length}/{maxFiles})
          </p>
          {files.map((file, index) => (
            <FileItem
              key={`${file.name}-${index}`}
              file={file}
              progress={progress[file.name]}
              onRemove={() => handleRemoveFile(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FileUploadZone;
