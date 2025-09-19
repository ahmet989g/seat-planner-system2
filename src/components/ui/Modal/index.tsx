// src/components/ui/Modal/index.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { ModalProps } from './types';
import { X } from 'lucide-react';
import { IconButton } from '../IconButton';

export function ModalContent({
  open,
  onClose,
  title,
  children,
  className,
  showClose = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className={cn(
        'backdrop:bg-black/50 backdrop:backdrop-blur-sm',
        'p-0 bg-transparent',
        'open:flex open:items-center open:justify-center',
        !open && 'hidden'
      )}
      onClose={onClose}
    >
      <div
        className={cn(
          'bg-white rounded-lg shadow-lg',
          'w-full max-w-lg mx-4',
          'border border-primary/10',
          className
        )}
      >
        {/* Header */}
        {(title || showClose) && (
          <div className="flex items-center justify-between p-4 border-b border-primary/10">
            {title && (
              <h2 className="text-lg font-semibold text-text">{title}</h2>
            )}
            {showClose && (
              <IconButton
                size="sm"
                variant="ghost"
                onClick={onClose}
              >
                <X className="h-4 w-4" />
              </IconButton>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          {children}
        </div>
      </div>
    </dialog>,
    document.body
  );
}

// Dynamic import with ssr disabled
import dynamic from 'next/dynamic';

const Modal = dynamic(() => Promise.resolve(ModalContent), {
  ssr: false,
});

export { Modal };