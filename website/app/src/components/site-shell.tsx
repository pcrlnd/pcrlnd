import { GithubIcon } from "@/components/brand-icons"
import { ExternalLink } from "@/components/link"

export const GITHUB = "https://github.com/pcrlnd"
export const TELEGRAM = "https://t.me/pcrolnd"
export const KOFI = "https://ko-fi.com/pcrlnd"

const navClass =
  "inline-flex items-center gap-2 px-1.5 py-1 text-sm min-[360px]:px-2 text-muted-foreground hover:text-foreground"

export function SiteHeader() {
  return (
    <nav
      aria-label="Site"
      className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-2 py-3 min-[360px]:gap-x-4 min-[360px]:px-4 sm:px-6">
        <a href="#" className="inline-flex items-center gap-2">
          <span className="text-base font-semibold tracking-tight">
            pcroland
          </span>
        </a>
        <div className="flex min-w-0 flex-wrap items-center gap-0 min-[360px]:gap-1">
          <a href="#projects" className={navClass}>
            Projects
          </a>
          <a href="#contributions" className={navClass}>
            Contributions
          </a>
          <a href="#contact" className={navClass}>
            Contact
          </a>
          <a href="#donate" className={navClass}>
            Donate
          </a>
          <ExternalLink href={GITHUB} className={navClass}>
            <GithubIcon className="size-4" />
            <span className="max-[359px]:sr-only">GitHub</span>
          </ExternalLink>
        </div>
      </div>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-6 text-sm text-muted-foreground max-[239px]:px-2 sm:px-6">
        <span>pcroland</span>
      </div>
    </footer>
  )
}
