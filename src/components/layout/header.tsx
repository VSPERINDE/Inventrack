import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { InvenTrackLogo } from '../icons';
import { Button } from '../ui/button';
import { Github } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <Link href="/" className="hidden items-center gap-2 md:flex">
            <InvenTrackLogo />
            <span className="font-semibold font-headline">InvenTrack</span>
        </Link>
      </div>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex-1 sm:flex-initial">
          {/* Search can be added here in the future */}
        </div>
        <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/VSPERINDE" target="_blank">
                <Github />
                <span className="sr-only">GitHub</span>
            </a>
        </Button>
      </div>
    </header>
  );
}
