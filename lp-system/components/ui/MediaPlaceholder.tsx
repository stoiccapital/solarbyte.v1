import React from 'react';

/**
 * Neutral block for hero / features / deep-dive media slots when no real UI is wired.
 */
export function MediaPlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex aspect-video w-full max-w-xl items-center justify-center rounded-xl border border-border-subtle bg-bg-neutral lg:max-w-2xl">
        <span className="text-sm text-text-muted">Preview</span>
      </div>
    </div>
  );
}
