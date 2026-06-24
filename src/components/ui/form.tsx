"use client"

import * as React from "react"
import { Control, Controller, FieldValues, FieldPath } from "react-hook-form"
import {
  ZodError,
} from "zod"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = ({
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const {
    handleSubmit,
    setValue,
    setValues,
    getValues,
    reset,
    resetField,
    resetDefaultValues,
    clearErrors,
    setError,
    setFocus,
    getFieldState,
    formState,
    subscribe,
    trigger,
    register,
    watch,
    unregister,
    ...rest
  } = props as any;

  return <div {...rest}>{children}</div>
}

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-2",
        className
      )}
      {...props}
    />
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef<
  HTMLLabelElement,
  React.HTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => {
  return (
    <Label
      ref={ref}
      className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)}
      {...props}
    />
  )
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef<
  any,
  React.HTMLAttributes<any>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("min-h-0 flex-1", className)}
      {...props}
    />
  )
})
FormControl.displayName = "FormControl"

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={cn("text-sm font-medium text-destructive", className)}
      {...props}
    />
  )
})
FormMessage.displayName = "FormMessage"

const FormField = <TFieldValues extends FieldValues>({
  control,
  name,
  render,
}: {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  render: (field: any) => any
}) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ fieldState, field }) => {
        return render({
          field,
          fieldState,
        })
      }}
    />
  )
}

export { Form, FormItem, FormLabel, FormControl, FormMessage, FormField }
