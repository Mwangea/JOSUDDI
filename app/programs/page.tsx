
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CTASection } from '@/components/cta-section'
import { FadeUp, ScaleIn, BounceIn } from '@/components/animations'
import { ProgramsTabs } from '@/components/programs-tabs'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Our Programs - JOSUDDI Disability Support Initiatives',
  description: 'Explore JOSUDDI programs: Savings Groups (VSLAs), Entrepreneurship Support, Advocacy & Awareness, and Disability Support initiatives for PWDs in Uganda.',
  keywords: 'disability support Uganda, PWD initiatives, VSLAs, entrepreneurship for disabled, disability awareness Uganda',
  openGraph: {
    title: 'Our Programs - Disability Support Initiatives',
    description: 'JOSUDDI programs supporting PWDs through savings groups, entrepreneurship, advocacy, and community initiatives.',
  },
}

export default function Programs() {
  const steps = [
    {
      number: '1',
      title: 'Reach Out',
      description: 'Contact us to discuss your needs or interests. We\'re here to help and answer any questions.',
    },
    {
      number: '2',
      title: 'Assessment',
      description: 'We conduct a brief assessment to understand your situation and connect you with the right program.',
    },
    {
      number: '3',
      title: 'Enrollment',
      description: 'Join our program and begin your journey toward empowerment and lasting change.',
    },
  ]

  const impactStats = [
    { label: 'PWDs Supported', value: '1,000+' },
    { label: 'Districts Reached', value: '3' },
    { label: 'Core Programs', value: '4' },
    { label: 'Community Groups', value: '70+' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section className="relative w-full overflow-hidden border-b border-border bg-gradient-to-b from-primary/10 via-background to-background py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-6 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />

        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-7">
              <span className="mb-5 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                Inclusive Programs
              </span>
              <h1 className="mb-5 text-4xl font-bold leading-tight text-foreground md:text-5xl">
                Practical Programs that Turn Support into Long-Term Independence
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
                We equip Persons with Disabilities with savings structures, enterprise support, advocacy,
                and social protection pathways across Kampala, Mukono, and Wakiso.
              </p>
            </FadeUp>

            <ScaleIn className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">Program Focus</p>
                <div className="mt-4 space-y-4">
                  <div className="rounded-xl border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Economic Empowerment</p>
                    <p className="text-lg font-semibold text-foreground">Savings Groups and Small Business Growth</p>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-4">
                    <p className="text-sm text-muted-foreground">Social Inclusion</p>
                    <p className="text-lg font-semibold text-foreground">Advocacy, Awareness, and Direct Disability Support</p>
                  </div>
                </div>
              </div>
            </ScaleIn>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {impactStats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 120}>
                <div className="rounded-xl border border-border bg-card/80 p-4 backdrop-blur">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto px-4">
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted rounded-xl" />}>
            <ProgramsTabs />
          </Suspense>
        </div>
      </section>

      <section className="w-full border-y border-border bg-muted/20 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <FadeUp className="text-center mb-12">
            <h2 className="mb-3 text-3xl font-bold text-foreground">How to Get Involved</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Your journey starts with one conversation and grows into practical, tailored support.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <FadeUp key={step.number} delay={i * 150}>
                <div className="group relative rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-primary/70 via-primary to-accent/70 opacity-70 transition-opacity group-hover:opacity-100" />
                  <BounceIn delay={i * 150 + 200}>
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      {step.number}
                    </div>
                  </BounceIn>
                  <h3 className="mb-3 text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <ScaleIn>
        <CTASection
          title="Ready to Transform Your Life?"
          description="Join over 1,000 PWDs who have benefited from JOSUDDI programs. Contact us today to learn which program is right for you."
          buttons={[
            { label: 'Join Our Program', href: '/contact', variant: 'default' },
            { label: 'Read Success Stories', href: '/impact-stories', variant: 'outline' },
          ]}
        />
      </ScaleIn>

      <Footer />
    </div>
  )
}