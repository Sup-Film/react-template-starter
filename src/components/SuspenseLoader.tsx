import React from 'react'

interface SuspenseLoaderProps {
  children: React.ReactNode
}

export const SuspenseLoader: React.FC<SuspenseLoaderProps> = ({ children }) => {
  return (
    <React.Suspense
      fallback={
        <div className="fade-in flex items-center gap-3 text-sm text-muted-foreground">
          <span className="relative flex h-4 w-4">
            <span className="absolute inset-0 rounded-full border-2 border-muted/60 border-t-primary animate-spin" />
          </span>
          <span>Loading...</span>
        </div>
      }
    >
      {children}
    </React.Suspense>
  )
}

export default SuspenseLoader
