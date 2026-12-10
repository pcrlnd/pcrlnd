import { ExternalLinkIcon, MailIcon } from "lucide-react"

import { AnchorHeading } from "@/components/anchor-heading"
import {
  GithubIcon,
  KofiIcon,
  MoneroIcon,
  TelegramIcon,
} from "@/components/brand-icons"
import { CopyBlock } from "@/components/copy-block"
import { EmailAddress } from "@/components/email-address"
import { ExternalLink } from "@/components/link"
import {
  GITHUB,
  KOFI,
  SiteFooter,
  SiteHeader,
  TELEGRAM,
} from "@/components/site-shell"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const heroButton =
  "h-11 max-w-full px-5 text-sm whitespace-normal! max-[239px]:h-auto max-[239px]:min-h-11 max-[239px]:w-full max-[239px]:px-3 max-[239px]:py-2"

const linkClass = "text-primary underline underline-offset-4 dark:text-blue-400"

const projects = [
  {
    name: "deew",
    icon: "deew.svg",
    href: "https://github.com/pcrlnd/deew",
    description:
      "Dolby Encoding Engine wrapper. Makes DD/DDP/TrueHD encoding simple.",
    tags: ["Rust", "CLI", "GUI", "Audio"],
    extra: { label: "deew.app", href: "https://deew.app" },
  },
  {
    name: "hdsync",
    icon: "hdsync.svg",
    href: "https://github.com/pcrlnd/hdsync",
    description:
      "Sync a dub to the original: compare pitch and speed on an overlaid spectrogram, edit the dub and export it.",
    tags: ["Rust", "GUI", "Audio"],
  },
  {
    name: "audatown",
    icon: "audatown.svg",
    href: "https://github.com/pcrlnd/audatown",
    description:
      "Audacity 4 fork without the cloud integration, promotions, telemetry, update checks and crash reporting.",
    tags: ["C++", "GUI", "Audio"],
  },
]

const contributions = [
  {
    name: "snippets",
    href: "https://github.com/encoding-hun/snippets",
    description: "A collection of useful snippets for a Linux shell.",
  },
  {
    name: "rules-and-standards",
    href: "https://github.com/encoding-hun/rules-and-standards",
    description: "Rules to follow when making Hungarian releases.",
  },
]

export default function App() {
  return (
    <div>
      <SiteHeader />
      <header className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-10 max-[239px]:px-2 sm:px-6 sm:py-16">
          <h1 className="text-2xl font-semibold tracking-tight break-words max-[239px]:text-base sm:text-4xl">
            Hi, I'm pcroland
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            I build tools focusing on audio encoding and P2P stuff.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink
              href={GITHUB}
              className={buttonVariants({
                size: "lg",
                className: heroButton,
              })}
            >
              <GithubIcon className="size-5" />
              View on GitHub
            </ExternalLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 max-[239px]:px-2 sm:px-6">
        <section
          id="projects"
          aria-labelledby="projects-h"
          className="py-12 sm:py-16"
        >
          <AnchorHeading
            as="h2"
            id="projects-h"
            target="projects"
            label="Projects"
            className="text-2xl font-semibold tracking-tight"
          >
            Projects
          </AnchorHeading>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li
                key={p.name}
                className="flex min-w-0 flex-col gap-3 border bg-card p-4 text-card-foreground max-[239px]:p-2"
              >
                <ExternalLink
                  href={p.href}
                  className="inline-flex w-fit items-center gap-2 font-semibold hover:underline hover:underline-offset-4"
                >
                  {p.icon && (
                    <img
                      src={p.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 shrink-0"
                    />
                  )}
                  {p.name}
                  <ExternalLinkIcon className="size-3" aria-hidden="true" />
                </ExternalLink>
                <p className="text-sm text-muted-foreground">{p.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t}>
                      <Badge variant="outline">{t}</Badge>
                    </li>
                  ))}
                </ul>
                {p.extra && (
                  <ExternalLink
                    href={p.extra.href}
                    className={"w-fit text-sm " + linkClass}
                  >
                    {p.extra.label}
                  </ExternalLink>
                )}
              </li>
            ))}
          </ul>
        </section>

        <Separator />

        <section
          id="contributions"
          aria-labelledby="contributions-h"
          className="py-12 sm:py-16"
        >
          <AnchorHeading
            as="h2"
            id="contributions-h"
            target="contributions"
            label="Contributions"
            className="text-2xl font-semibold tracking-tight"
          >
            Contributions
          </AnchorHeading>
          <p className="mt-2 mb-6 max-w-2xl text-muted-foreground">
            I also contribute to{" "}
            <ExternalLink
              className={linkClass}
              href="https://github.com/encoding-hun"
            >
              encoding-hun
            </ExternalLink>
            .
          </p>
          <ul className="border bg-card text-card-foreground">
            {contributions.map((c) => (
              <li
                key={c.name}
                className="flex flex-col gap-1 border-b p-4 last:border-b-0 max-[239px]:p-2"
              >
                <ExternalLink
                  href={c.href}
                  className="inline-flex w-fit items-center gap-2 text-sm font-medium hover:underline hover:underline-offset-4"
                >
                  {c.name}
                  <ExternalLinkIcon className="size-3" aria-hidden="true" />
                </ExternalLink>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <Separator />

        <section
          id="contact"
          aria-labelledby="contact-h"
          className="py-12 sm:py-16"
        >
          <AnchorHeading
            as="h2"
            id="contact-h"
            target="contact"
            label="Contact"
            className="text-2xl font-semibold tracking-tight"
          >
            Contact
          </AnchorHeading>
          <div className="mt-6 border bg-card text-card-foreground">
            <div className="flex flex-col gap-1 border-b p-4 max-[239px]:p-2">
              <p className="text-sm font-medium">Telegram</p>
              <ExternalLink
                className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                href={TELEGRAM}
              >
                <TelegramIcon className="size-4 shrink-0 text-[#26a5e4]" />
                @pcrolnd
                <ExternalLinkIcon className="size-3" aria-hidden="true" />
              </ExternalLink>
            </div>
            <div className="flex flex-col gap-1 p-4 max-[239px]:p-2">
              <p className="text-sm font-medium">E-mail</p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <MailIcon className="size-4 shrink-0" aria-hidden="true" />
                <EmailAddress />
              </p>
            </div>
          </div>
        </section>

        <Separator />

        <section
          id="donate"
          aria-labelledby="donate-h"
          className="py-12 sm:py-16"
        >
          <AnchorHeading
            as="h2"
            id="donate-h"
            target="donate"
            label="Donate"
            className="text-2xl font-semibold tracking-tight"
          >
            Donate
          </AnchorHeading>
          <p className="mt-2 mb-6 max-w-2xl text-muted-foreground">
            If you like my work, you can support me on Ko-fi or with Monero.
          </p>

          <div className="border bg-card text-card-foreground">
            <div className="flex flex-col gap-3 p-4 max-[239px]:p-2">
              <p className="text-sm font-medium">pcroland</p>
              <ExternalLink
                className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                href={KOFI}
              >
                <KofiIcon className="size-4 shrink-0 text-[#ff6433]" />
                Ko-fi
                <ExternalLinkIcon className="size-3" aria-hidden="true" />
              </ExternalLink>
              <div className="flex flex-col gap-2">
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MoneroIcon className="mt-0.5 size-4 shrink-0 text-[#ff6600]" />
                  Monero
                </p>
                <CopyBlock
                  text="42pcroLMNqQbs87sSuNNTk8E8XHD88NhnSAx3exA3s1mHWAAyKH1oBw7dScYVRx3VJhUZT96QZNeo9Uw2qL72kwoHxVBXmL"
                  label="pcroland Monero address"
                  wrap
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
