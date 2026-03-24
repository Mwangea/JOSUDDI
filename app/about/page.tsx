import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CTASection } from '@/components/cta-section'
import { Check } from 'lucide-react'
import {
  FadeUp,
  SlideIn,
  ScaleIn,
  BounceIn,
} from '@/components/animations'
import { ExpandableText } from '@/components/expandable-text'

export const metadata: Metadata = {
  title: 'About JOSUDDI - Our Story & Mission',
  description: 'Learn about JOSUDDI, founded in 2022 to empower PWDs in Kampala and Wakiso through advocacy, support, and community initiatives.',
  openGraph: {
    title: 'About JOSUDDI - Our Story & Mission',
    description: 'Learn about JOSUDDI, founded in 2022 to empower PWDs in Kampala and Wakiso through advocacy, support, and community initiatives.',
  },
}

export default function About() {
  const coreValues = [ { title: 'Inclusion', description: 'We are committed to creating an environment where people living with disabilities are fully included, respected, and given equal opportunities to participate in all aspects of society.', }, { title: 'Empowerment', description: 'We believe in the power of community and partnerships, working together with members, stakeholders, and society to create meaningful and inclusive change.', }, { title: 'Community', description: 'We believe in the power of community and partnerships, working together with members, stakeholders, and society to create meaningful and inclusive change.', }, { title: 'Self Reliance', description: 'We believe PWDs are not recipients of charity, they are agents of their own change. Everything we do builds independence, not dependency.', }, { title: 'Dignity', description: 'Every person with a disability deserves to be seen, valued, and included but not pitied. We measure our success by how many PWDs are happy and smiling', }, { title: 'Sustainability', description: 'We promote long-term, community-driven initiatives such as savings groups and entrepreneurship that create lasting impact beyond short-term support.', }, ]

  const disabilities = [
    'Physical Disabilities',
    'Visual Impairments',
    'Hearing Impairments',
    'Intellectual Disabilities',
    'Caretakers of Children with Disabilities',
    'Multiple Disabilities',
  ]

  const highlights = [
    { label: 'Founded', value: '2022' },
    { label: 'Beneficiaries', value: '1,000+' },
    { label: 'Community Groups', value: '30+' },
  ]

  const storyMilestones = [
    {
      title: 'Community Rooted Beginning',
      description:
        'JOSUDDI started from lived experiences of Persons with Disabilities who organized through an economic empowerment journey and built a shared path forward.',
    },
    {
      title: 'From Association to Movement',
      description:
        'What began as a small association in Kampala grew into active, neighborhood-level participation across Nabweru and Wakiso.',
    },
    {
      title: 'Sustainable Impact Today',
      description:
        'Through VSLAs, capacity building, and advocacy, the initiative now supports long-term independence and dignity for thousands.',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section className="w-full py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10">
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="lg:sticky lg:top-24 space-y-6">
                <SlideIn from="left">
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <p className="text-sm uppercase tracking-wide text-primary font-semibold mb-2">About JOSUDDI</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">
                      Our Story,
                      <br />
                      Mission & Impact
                    </h1>
                    <p className="text-muted-foreground">
                      A disability-led movement creating inclusive, sustainable opportunities for communities in Uganda.
                    </p>
                  </div>
                </SlideIn>

                <FadeUp delay={120}>
                  <div className="rounded-2xl border border-border bg-muted/30 p-5 space-y-3">
                    {highlights.map((item) => (
                      <div key={item.label} className="flex items-end justify-between gap-2 border-b border-border/60 pb-2 last:border-0 last:pb-0">
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <span className="text-xl font-bold text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </FadeUp>
              </div>
            </aside>

            <main className="lg:col-span-8 xl:col-span-9 space-y-6 md:space-y-8">
              <FadeUp>
                <article className="rounded-2xl border border-border bg-background p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Our Background</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                    JOSUDDI (Joint Sustainable Development Disability Initiative) was founded in 2022 in Uganda by Persons with Disabilities who decided to organize around shared lived experience.
                  </p>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    What started as a small association in Kampala has grown into a network serving over 1,000 beneficiaries through 30+ Village Savings and Loan Associations in Kampala, Nabweru, and Wakiso.
                  </p>
                </article>
              </FadeUp>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {storyMilestones.map((milestone, i) => (
                  <FadeUp key={milestone.title} delay={i * 100}>
                    <article className="rounded-2xl border border-border bg-primary/5 p-6 h-full">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </article>
                  </FadeUp>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SlideIn from="left">
                  <article className="rounded-2xl border border-border bg-card p-6 md:p-7 h-full">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Vision</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      A Uganda where people living with disabilities live independently, with dignity, equal opportunities, and an improved quality of life.
                    </p>
                  </article>
                </SlideIn>
                <SlideIn from="right" delay={120}>
                  <article className="rounded-2xl border border-border bg-card p-6 md:p-7 h-full">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Mission</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      To empower people living with disabilities through sustainable income generation, advocacy, skills development, and community-led action.
                    </p>
                  </article>
                </SlideIn>
              </div>

              <FadeUp delay={120}>
                <article className="rounded-2xl border border-border bg-muted/30 p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Who We Serve</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    We work with people across multiple disability categories, including caregivers of children with disabilities.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {disabilities.map((disability, i) => (
                      <FadeUp key={disability} delay={i * 70}>
                        <div className="flex gap-2">
                          <BounceIn delay={i * 70 + 90}>
                            <Check size={18} className="text-primary mt-1 flex-shrink-0" />
                          </BounceIn>
                          <span className="text-sm text-muted-foreground">{disability}</span>
                        </div>
                      </FadeUp>
                    ))}
                  </div>
                </article>
              </FadeUp>

              <FadeUp delay={160}>
                <article className="rounded-2xl border border-border bg-background p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-5">Core Values</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {coreValues.map((value, i) => (
                      <FadeUp key={value.title} delay={i * 90}>
                        <div className="rounded-xl border border-border bg-card p-5 h-full">
                          <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                          <ExpandableText text={value.description} />
                        </div>
                      </FadeUp>
                    ))}
                  </div>
                </article>
              </FadeUp>

              <FadeUp delay={200}>
                <article className="rounded-2xl border border-border bg-primary/5 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Why This Work Matters</h2>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Persons with disabilities in Uganda are disproportionately affected by poverty, exclusion from education and employment, and unequal access to healthcare.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    JOSUDDI focuses on practical systems of self-reliance so communities can build long-term resilience with dignity and agency.
                  </p>
                </article>
              </FadeUp>
            </main>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <ScaleIn>
        <CTASection
          title="Be Part of Our Mission"
          description="Whether you're a PWD seeking support or someone who wants to contribute to our cause, there's a place for you at JOSUDDI."
          buttons={[
            { label: 'Join Us', href: '/contact', variant: 'default' },
            { label: 'Learn Our Programs', href: '/programs', variant: 'outline' },
          ]}
        />
      </ScaleIn>

      <Footer />
    </div>
  )
}