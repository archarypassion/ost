import './directory.css';
import LandingSiteNav from '@/components/LandingSiteNav';
import LandingSiteFooter from '@/components/LandingSiteFooter';

export default function DirectoryLayout({ children }) {
  return (
    <div className="landing-page">
      <LandingSiteNav />
      <div className="ost-dir-scope">{children}</div>
      <LandingSiteFooter />
    </div>
  );
}
