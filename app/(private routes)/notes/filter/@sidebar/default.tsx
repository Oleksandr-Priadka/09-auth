'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import css from './SidebarNotes.module.css';

const filters = [
  { label: 'All notes', slug: 'all' },
  ...['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'].map((tag) => ({
    label: tag,
    slug: tag,
  })),
];

export default function SidebarNotes() {
  const pathname = usePathname();

  return (
    <nav aria-label="Note filters">
      <ul className={css.menuList}>
        {filters.map(({ label, slug }) => {
          const href = `/notes/filter/${slug}`;
          const isActive = pathname === href;

          return (
            <li key={slug}>
              <Link
                href={href}
                className={isActive ? `${css.menuLink} ${css.active}` : css.menuLink}
                aria-current={isActive ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
