import { SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'Contact',
  description: `Contact ${SITE_NAME} for help, tool feedback, open-source submissions, or privacy-related requests.`,
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }) {
  return children;
}
