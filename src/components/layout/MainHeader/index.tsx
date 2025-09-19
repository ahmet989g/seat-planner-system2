// Original source path: src/components/layout/MainHeader/index.tsx
import Link from 'next/link';
import { MainNav } from './MainNav';

export function MainHeader() {
  return (
    <header className="w-full bg-primary">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-accent font-bold text-xl">
            STAGEPLANNER.IO
          </Link>
          <MainNav />
        </div>
      </div>
    </header>
  );
}