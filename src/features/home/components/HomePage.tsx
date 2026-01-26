import React, { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useHomeData } from '../hooks/useHomeData'

const chapters = [
  {
    label: 'Chapter I',
    title: 'Foundation',
    description: 'A curated layout where features, routes, and shared UI move in concert.'
  },
  {
    label: 'Chapter II',
    title: 'Flow',
    description: 'Suspense-first data loading keeps experiences smooth and confident.'
  },
  {
    label: 'Chapter III',
    title: 'Finish',
    description: 'Bun-powered tooling accelerates delivery without sacrificing craft.'
  }
]

const featureCards = [
  {
    title: 'Feature-first architecture',
    description: 'Domain modules stay autonomous, predictable, and effortless to scale.'
  },
  {
    title: 'Intentional routing',
    description: 'Centralized route tree with lazy loading keeps bundles focused.'
  },
  {
    title: 'Suspense-ready data',
    description: 'TanStack Query handles cache and orchestration with clear boundaries.'
  }
]

const metrics = [
  {
    value: '19',
    label: 'React version',
    description: 'Latest stable, ready for modern APIs.'
  },
  {
    value: '5',
    label: 'Core layers',
    description: 'App, routes, features, UI, and shared types.'
  },
  {
    value: '0',
    label: 'Layout shifts',
    description: 'Suspense-first loading keeps the frame steady.'
  }
]

const metaTags = ['Luxury-grade UX', 'Bun-first', 'Shadcn-ready']

export const HomePage: React.FC = () => {
  const { data } = useHomeData()

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.scroll-reveal'))

    if (elements.length === 0) {
      return
    }

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const revealDelay = (delay: number) =>
    ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties)

  return (
    <div className="space-y-24">
      <section className="scroll-reveal relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-card/95 p-10 shadow-luxury">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(202,138,4,0.22),transparent_70%)]"
        />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative z-10 space-y-6">
            <Badge variant="accent">Luxury React Starter</Badge>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {data.title}
            </h1>
            <p className="max-w-xl text-base text-muted-foreground">{data.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a href="#steps">
                  Start a new project
                  <ArrowUpRight size={16} />
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a href="#structure">View structure</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {metaTags.map((tag) => (
                <span key={tag} className="rounded-full border border-border/70 px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative z-10 grid gap-4">
            <Card className="scroll-reveal" style={revealDelay(80)}>
              <CardHeader>
                <CardDescription className="uppercase tracking-[0.3em]">
                  Signature stack
                </CardDescription>
                <CardTitle>Premium defaults</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                  {data.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="scroll-reveal bg-foreground text-background" style={revealDelay(140)}>
              <CardHeader>
                <CardDescription className="uppercase tracking-[0.3em] text-primary/80">
                  Launch sequence
                </CardDescription>
                <CardTitle>Next steps</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal space-y-2 pl-4 text-sm text-background/80">
                  {data.nextSteps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="space-y-10" id="story">
        <div className="scroll-reveal space-y-3">
          <Badge>Storyline</Badge>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Designed to move in three precise chapters.
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Every layer is aligned so that new products feel deliberate, confident, and
            instantly recognizable.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {chapters.map((chapter, index) => (
            <Card
              key={chapter.title}
              className="scroll-reveal"
              style={revealDelay(120 + index * 80)}
            >
              <CardHeader>
                <CardDescription className="uppercase tracking-[0.3em]">
                  {chapter.label}
                </CardDescription>
                <CardTitle>{chapter.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{chapter.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-10" id="structure">
        <div className="scroll-reveal space-y-3">
          <Badge>Architecture</Badge>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Feature-first, luxury-level clarity.
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Keep shared UI timeless, while feature modules evolve with your product lines.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featureCards.map((feature, index) => (
            <Card
              key={feature.title}
              className="scroll-reveal transition-transform duration-200 hover:-translate-y-1"
              style={revealDelay(140 + index * 80)}
            >
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <Separator />
        <div className="grid gap-6 md:grid-cols-3">
          {metrics.map((metric, index) => (
            <Card
              key={metric.label}
              className="scroll-reveal"
              style={revealDelay(120 + index * 80)}
            >
              <CardHeader className="space-y-4">
                <span className="text-4xl font-semibold text-primary">{metric.value}</span>
                <div>
                  <CardTitle className="text-lg">{metric.label}</CardTitle>
                  <CardDescription>{metric.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="scroll-reveal" id="steps">
        <Card className="border-border/40 bg-foreground text-background">
          <CardHeader className="space-y-4">
            <Badge variant="accent" className="border-primary/40 text-primary">
              Ready to launch
            </Badge>
            <CardTitle className="text-3xl sm:text-4xl">
              Move from idea to refined React experience.
            </CardTitle>
            <CardDescription className="text-background/70">
              Start with a premium foundation and let your product story unfold without
              friction.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a href="#story">
                  Explore the chapters
                  <ArrowUpRight size={16} />
                </a>
              </Button>
              <Button asChild variant="ghost" className="border-background/40 text-background hover:border-primary">
                <a href="#structure">Review the layout</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export default HomePage
