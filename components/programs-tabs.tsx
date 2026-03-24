'use client'

import { useSearchParams } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Image from 'next/image'
import { FadeUp, FadeIn, SlideIn, ScaleIn, BounceIn } from '@/components/animations'

const programs = [
    {
      id: 'vslas',
      title: 'Savings Groups (VSLAs)',
      short: 'Village Savings and Loan Associations for PWDs in Uganda',
      overview: 'Our Village Savings and Loan Associations are the heartbeat of JOSUDDI. Members meet weekly, contribute mandatory savings, and access revolving loans to invest in their businesses and cover emergencies. We currently support over 30 VSLAs across Kampala, Mukono, and Wakiso.',
      image: '/images/vsla-program.jpg',
      imageAlt: 'Women and men in a VSLA savings group meeting, managing finances together',
      benefits: [
        'Safe savings mechanism',
        'Access to emergency loans for health and education',
        'Training in financial literacy and business management',
        'Social support and peer mentoring',
        'Access to affordable loans without collateral and at low interest rates',
      ],
      impact: 'Our VSLA members have collectively saved over UGX 50 million and accessed loans for health services, education, and business startups.',
      target: 'PWDs aged 18+, living in Kampala, Mukono and Wakiso communities',
    },
    {
      id: 'entrepreneurship',
      title: 'Entrepreneurship Support',
      short: 'Business Training and Support for Persons with Disabilities',
      overview: 'We nurture the culture of entrepreneurship as the most sustainable path to income for PWDs who face discrimination in formal employment. Members receive business skills training, mentorship, and access to capital — not as charity, but as investment in their potential.',
      image: '/images/entrepreneurship.jpg',
      imageAlt: 'Person with disability running their own successful business',
      benefits: [
        'Business skills and entrepreneurship training',
        'Market linkages and business networking',
        'Mentorship from our team',
        'Access to start-up capital',
        'Ongoing business coaching and support',
      ],
      impact: 'Over 150 PWDs have started sustainable businesses, generating over UGX 200 million in annual income.',
      target: 'PWDs with business ideas or existing businesses looking to grow',
    },
    {
      id: 'advocacy',
      title: 'Advocacy & Awareness',
      short: 'Disability Inclusion Advocacy in Kampala & Wakiso',
      overview: 'We work to create communities that genuinely value PWDs not just tolerate them. This means shifting mindsets, advocating for inclusion in local decision-making, and building the confidence of PWDs to speak up, lead, and participate fully in community life.',
      image: '/images/impact-story-2.jpg',
      imageAlt: 'Community members and PWDs together in an awareness campaign',
      benefits: [
        'Community awareness campaigns on disability inclusion',
        'Disability rights training and advocacy workshops',
        'Policy engagement and government advocacy',
        'Media campaigns challenging disability stigma',
        'Youth leadership programs',
      ],
      impact: 'Our campaigns have reached 30+ communities and influenced local government policies on PWD inclusion.',
      target: 'General public, PWDs, community leaders, and policymakers',
    },
    {
      id: 'disability-support',
      title: 'Disability Support',
      short: 'Direct Support for PWDs & Caregivers in Uganda',
      overview: 'We provide direct support to adults living with physical disability, cerebral palsy, intellectual disability, hearing impairment, mental illness, and speech disability — as well as parents and caretakers of children with disabilities, recognising that the burden of disability often extends to the whole family.',
      image: '/images/impact-story-3.jpg',
      imageAlt: 'PWD receiving training and support for skill development',
      benefits: [
        'Assistive device support',
        'Healthcare and support linkages',
        'Vocational training and skills development',
        'Rehabilitation and counseling services',
      ],
      impact: 'Provided support devices to 50+ PWDs, trained 100+ PWDs in various skills, supported 50+ PWDs and caregivers with healthcare linkages.',
      target: 'Vulnerable PWDs and caretakers of children with disabilities in our communities',
    },
  ]


const validTabs = programs.map((p) => p.id)

export function ProgramsTabs() {
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const defaultTab = validTabs.includes(tabParam ?? '') ? tabParam! : 'vslas'

  return (
    <FadeIn>
      <Tabs defaultValue={defaultTab} className="w-full">
        <FadeUp>
          <TabsList className="mb-10 grid h-auto w-full grid-cols-2 gap-2 rounded-2xl bg-muted/60 p-2 md:grid-cols-4">
            {programs.map((program) => (
              <TabsTrigger
                key={program.id}
                value={program.id}
                className="rounded-xl border border-transparent px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-all data-[state=active]:border-border data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                <span className="truncate">{program.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </FadeUp>

        {programs.map((program) => (
          <TabsContent key={program.id} value={program.id} className="space-y-8 rounded-2xl border border-border bg-card p-5 md:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <SlideIn from="left">
                  <h2 className="mb-2 text-3xl font-bold text-foreground">{program.title}</h2>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">{program.short}</p>
                </SlideIn>

                <FadeUp delay={100}>
                  <div>
                    <h3 className="mb-4 text-xl font-semibold text-foreground">Overview</h3>
                    <p className="text-lg leading-relaxed text-muted-foreground">{program.overview}</p>
                  </div>
                </FadeUp>

                <div>
                  <FadeUp delay={150}>
                    <h3 className="mb-5 text-xl font-semibold text-foreground">Key Benefits</h3>
                  </FadeUp>
                  <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {program.benefits.map((benefit, idx) => (
                      <FadeUp key={idx} delay={idx * 70 + 180}>
                        <li className="flex h-full gap-3 rounded-xl border border-border bg-background p-3">
                          <BounceIn delay={idx * 70 + 230}>
                            <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
                              ✓
                            </span>
                          </BounceIn>
                          <span className="text-sm text-muted-foreground md:text-base">{benefit}</span>
                        </li>
                      </FadeUp>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-5">
                <ScaleIn>
                  <div className="relative h-72 overflow-hidden rounded-2xl border border-border shadow-md md:h-80">
                    <Image src={program.image} alt={program.imageAlt} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                </ScaleIn>

                <SlideIn from="right" delay={100}>
                  <div className="h-full rounded-xl border border-border bg-primary/5 p-6">
                    <h4 className="mb-2 font-semibold text-foreground">Our Impact</h4>
                    <p className="text-muted-foreground">{program.impact}</p>
                  </div>
                </SlideIn>

                <SlideIn from="right" delay={150}>
                  <div className="h-full rounded-xl border border-border bg-muted/30 p-6">
                    <h4 className="mb-2 font-semibold text-foreground">Target Beneficiaries</h4>
                    <p className="text-muted-foreground">{program.target}</p>
                  </div>
                </SlideIn>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </FadeIn>
  )
}