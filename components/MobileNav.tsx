'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bookmark, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const navItems = [
    { icon: Home, label: 'Home', path: '/', active: isHome },
    { icon: Search, label: 'Search', path: '/', active: false },
    { icon: Bookmark, label: 'Saved', path: '/', active: false },
    { icon: User, label: 'Profile', path: '/', active: false },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-cream border-t border-warm-sand z-50 safe-area-inset-bottom">
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.path}
            className={cn(
              'flex flex-col items-center justify-center gap-1 transition-colors',
              item.active ? 'text-terracotta' : 'text-oat hover:text-cocoa'
            )}
          >
            <item.icon className="w-5 h-5" strokeWidth={item.active ? 2.5 : 2} />
            <span className="text-xs">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
