import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact JOSUDDI - Get In Touch',
  description:
    'Contact JOSUDDI in Kampala, Nabweru, and Wakiso Districts, Uganda. Reach out for support, partnerships, donations, or volunteer opportunities.',
  keywords:
    'contact JOSUDDI, disability support Uganda, PWD support Kampala, NGO contact Uganda, volunteer JOSUDDI',
  openGraph: {
    title: 'Contact JOSUDDI - Get In Touch',
    description:
      'Reach JOSUDDI for disability support, partnerships, donations, and community engagement in Uganda.',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
