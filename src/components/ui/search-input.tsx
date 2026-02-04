import * as React from "react";
import { cn } from "@/lib/utils";
import { Search, X, Command } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  /** Value of the search input */
  value: string;
  /** Called when the search value changes */
  onChange: (value: string) => void;
  /** Show keyboard shortcut hint */
  showShortcut?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Optional className for styling */
  className?: string;
}

/**
 * Search input with keyboard shortcut hint and clear button
 *
 * @example
 * ```tsx
 * <SearchInput
 *   value={search}
 *   onChange={setSearch}
 *   placeholder="Search services..."
 *   showShortcut
 * />
 * ```
 */
export function SearchInput({
  value,
  onChange,
  showShortcut = true,
  placeholder = "Search...",
  className,
  ...props
}: SearchInputProps): React.ReactElement {
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Handle keyboard shortcut (Cmd/Ctrl + K)
  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent): void {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className={cn("relative", className)}>
      {/* Search Icon */}
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

      {/* Input */}
      <Input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10 pr-20"
        {...props}
      />

      {/* Right Side: Clear button or keyboard shortcut */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        )}

        {showShortcut && !value && (
          <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground sm:flex">
            <Command className="size-3" />K
          </kbd>
        )}
      </div>
    </div>
  );
}

export default SearchInput;
