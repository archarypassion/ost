import { SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'About',
  description: `How ${SITE_NAME} curates 50 open-source AI tools, Hugging Face integrations, hardware specs, and self-hosted alternatives.`,
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }) {
  return children;
}
