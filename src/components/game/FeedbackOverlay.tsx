import { memo } from 'react';

interface FeedbackOverlayProps {
  type: 'success' | 'fail' | null;
}

export const FeedbackOverlay = memo(({ type }: FeedbackOverlayProps) => {
  if (!type) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-50 transition-opacity duration-100 ${
        type === 'success' ? 'bg-feedback-success' : 'bg-feedback-fail'
      }`}
      style={{ opacity: 0.4 }}
    />
  );
});

FeedbackOverlay.displayName = 'FeedbackOverlay';
