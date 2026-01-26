import React from 'react'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const ErrorState: React.FC<ErrorComponentProps> = ({ error, reset }) => {
  const message = error instanceof Error ? error.message : 'Unknown error'

  return (
    <div className="mx-auto mt-16 max-w-xl">
      <Card className="border-destructive/30 bg-destructive/5">
        <CardHeader>
          <CardTitle>Something went wrong</CardTitle>
          <CardDescription>{message}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button type="button" onClick={reset} variant="secondary">
            Try again
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default ErrorState
