import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <p className="text-sm">© {new Date().getFullYear()} Riziki Caterers. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="#" className="transition-colors hover:text-primary" aria-label="Facebook">
            <Facebook className="h-5 w-5" />
          </Link>
          <Link href="#" className="transition-colors hover:text-primary" aria-label="Instagram">
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="#" className="transition-colors hover:text-primary" aria-label="TikTok">
            <Twitter className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
