import { cn } from "~/lib/utils"

type Props = React.ComponentProps<"div"> & { size?: "default" | "narrow" }

export function Container({ className, size = "default", ...props }: Props) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "narrow" ? "max-w-3xl" : "max-w-6xl",
        className,
      )}
      {...props}
    />
  )
}
