import { SITE_NAME } from '@/lib/tools-catalog';

export const metadata = {
  title: 'About',
  description: `What ${SITE_NAME} is, who it is for, and how our free technical SEO tools and open-source directory work.`,
  alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }) {
  return children;
}
