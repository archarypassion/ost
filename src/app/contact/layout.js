import { SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'Contact & Submit an AI Tool',
  description: `Contact ${SITE_NAME} to suggest an open-source AI tool, report an outdated repo/license, or ask privacy questions.`,
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }) {
  return children;
}
