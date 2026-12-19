'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { cn, isActive } from '@/lib/utils';
import Typography from '@/components/primitives/Typography';
import { iconMap } from '@/config/sidebar.config';

export type SidebarItem = {
  label: string;
  href: string;
  icon?: keyof typeof iconMap;
};

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
  items: SidebarItem[];
  title?: string;
  logo?: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
};

const MobileSidebar = ({
  open,
  onClose,
  items,
  title = 'Menu',
  logo,
  className,
  footer,
}: MobileSidebarProps) => {
  const pathname = usePathname();

  // Lock body scroll and listen for ESC only while open.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden='true'
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      />

      {/* Sidebar */}
      <aside
        role='dialog'
        aria-modal='true'
        aria-label={title}
        // `inert` removes the off-screen links from tab order and the
        // accessibility tree while closed, without killing the slide animation.
        inert={!open}
        className={cn(
          // FIX: h-dvh instead of h-screen. On mobile browsers 100vh is the
          // *largest* viewport (URL bar retracted), so the bottom of the panel,
          // and your footer, sat behind the browser toolbar.
          'fixed top-0 left-0 z-50 flex h-dvh w-[82%] max-w-[320px] flex-col lg:hidden',
          'border-r border-neutral-100 bg-white shadow-2xl',
          'transition-transform duration-300 ease-out',
          open ? 'translate-x-0' : '-translate-x-full',
          className
        )}
      >
        {/* Header */}
        <div className='flex shrink-0 items-center justify-between border-b border-neutral-100 px-5 py-4'>
          <div className='flex items-center gap-3'>
            {logo}
            <Typography weight='bold' className='text-lg'>
              {title}
            </Typography>
          </div>

          <button
            type='button'
            onClick={onClose}
            aria-label='Close menu'
            className='flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-neutral-100'
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav items: min-h-0 lets this flex child shrink and scroll
            instead of pushing the footer out of the panel. */}
        <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4'>
          <nav aria-label={title} className='flex flex-col gap-1'>
            {items.map((item) => {
              const active = isActive(pathname, item.href, item.href);
              const Icon = item.icon ? iconMap[item.icon] : undefined;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                  )}
                >
                  {Icon && (
                    <Icon
                      size={20}
                      className={cn(
                        'transition-colors',
                        active ? 'text-primary' : 'text-neutral-500 group-hover:text-neutral-900'
                      )}
                    />
                  )}

                  <Typography weight={active ? 'semibold' : 'medium'} className='text-sm'>
                    {item.label}
                  </Typography>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer: shrink-0 so it never gets squeezed; safe-area padding
            replaces the mb-10 hack and clears the iPhone home indicator. */}
        {footer && (
          <div className='shrink-0 border-t border-neutral-100 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]'>
            {footer}
          </div>
        )}
      </aside>
    </>
  );
};

export default MobileSidebar;
