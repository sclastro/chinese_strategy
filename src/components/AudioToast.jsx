import { SpeakerIcon } from './SpeakerButton';

export function AudioToast({ toast }) {
  if (!toast) return null;

  return (
    <div className="audio-toast" role="status" aria-live="polite">
      <div className="audio-toast-icon">
        <SpeakerIcon size={16} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.72rem', color: '#b7d4ce', letterSpacing: '0.08em' }}>
          {toast.label}
        </div>
        <div
          className="font-serif"
          style={{
            fontSize: '0.92rem',
            color: '#faf7f0',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {toast.detail}
        </div>
      </div>
    </div>
  );
}
