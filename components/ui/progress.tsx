"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-4 w-full overflow-hidden rounded-md bg-gray-100",    // bg-secondary for light
      className
    )}
    {...props}
    style={{
      boxShadow: 'inset 0 0 4px 1px rgba(0, 0, 0, 0.4)',
    }}
  >
    <ProgressPrimitive.Indicator
      // className="h-full w-full flex-1 bg-blue-500 transition-all"
      // style={{ transform: `translateX(-${100 - (value || 0)}%)` }}

    className="h-full w-full flex-1 transition-all"
    style={{
      transform: `translateX(-${100 - (value || 0)}%)`,
      backgroundColor: 'rgb(200, 0, 0)',//'rgb(100, 130, 195)',
      backgroundImage: `url('/borjgala.svg')`,
      backgroundRepeat: 'repeat-x',
      backgroundSize: 'auto 100%', // Adjust based on your design
      backgroundPosition: 'center',
    }}
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress }
