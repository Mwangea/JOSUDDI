import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impact Stories - JOSUDDI Success Stories',
  description:
    "Read inspiring success stories and testimonials from PWDs whose lives have been transformed through JOSUDDI programs.",
  openGraph: {
    title: 'Impact Stories - JOSUDDI Success Stories',
    description:
      'Inspiring stories of PWDs transforming their lives through our programs.',
  },
}

export default function ImpactStoriesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
