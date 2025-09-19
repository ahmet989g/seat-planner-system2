// Original source path: src/components/layout/MainHeader/MainNav.tsx
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/plans', label: 'Stages' },
  { href: '/seances', label: 'Seances' },
];

export function MainNav() {
  return (
    <nav>
      <ul className="flex gap-6">
        {navItems.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-white hover:text-accent transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}