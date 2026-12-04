import { cn } from "~/lib/utils"

type Props = {
  src: string
  alt: string
  caption?: React.ReactNode
  className?: string
}

export function Figure({ src, alt, caption, className }: Props) {
  return (
    <figure className={cn("my-8", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full rounded-sm border bg-white"
      />
      {caption && (
        <figcaption className="mt-2.5 measure text-[13px] leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function FigureGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("my-8 grid gap-5 sm:grid-cols-2 [&_figure]:my-0", className)}>
      {children}
    </div>
  )
}
