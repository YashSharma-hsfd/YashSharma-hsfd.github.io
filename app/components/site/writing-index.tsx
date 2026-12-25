import { Link } from "react-router"
import { Badge } from "~/components/ui/badge"
import type { Post } from "~/data/writing"
import { cn } from "~/lib/utils"

export function WritingIndex({ posts, className }: { posts: Post[]; className?: string }) {
  return (
    <ul className={cn("m-0 list-none border-t p-0", className)}>
      {posts.map((post) => {
        const body = (
          <>
            <span className="text-sm text-muted-foreground md:pt-1">
              <span className="block">{post.kind}</span>
              <span className="block font-mono tnum text-xs">{post.year}</span>
            </span>
            <span className="min-w-0">
              <span className="block text-[1.05rem] font-medium tracking-tight text-foreground">
                {post.title}
              </span>
              <span className="mt-1.5 block measure text-sm leading-relaxed text-muted-foreground">
                {post.summary}
              </span>
              <span className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <Badge key={t} variant="outline" className="font-normal text-muted-foreground">
                    {t}
                  </Badge>
                ))}
              </span>
            </span>
          </>
        )
        const cls =
          "grid gap-2 px-3 py-5 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-6 no-underline transition-colors"
        return (
          <li key={post.slug} id={post.slug} className="border-b scroll-mt-20">
            {post.href ? (
              <Link
                to={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(cls, "hover:bg-muted/60 focus-visible:bg-muted/60")}
              >
                {body}
              </Link>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
