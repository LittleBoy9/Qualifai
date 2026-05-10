import { render } from 'preact';
import { useState } from 'preact/hooks';

function Widget() {
  const [open, setOpen] = useState(false);

  return (
    <div style={shellStyle}>
      {open ? (
        <div style={panelStyle}>
          <div style={headerStyle}>
            <strong>Qualifai</strong>
            <button
              aria-label="Close widget"
              style={iconButtonStyle}
              onClick={() => setOpen(false)}
            >
              x
            </button>
          </div>
          <div style={bodyStyle}>
            <p style={copyStyle}>
              Ask about treatment fit, urgency, insurance, or booking.
            </p>
            <button aria-label="Start qualification" style={ctaStyle}>
              Start qualification
            </button>
          </div>
        </div>
      ) : null}

      <button
        aria-label={open ? 'Close chat' : 'Open chat'}
        style={launcherStyle}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Chat'}
      </button>
    </div>
  );
}

const shellStyle = {
  position: 'fixed',
  right: '20px',
  bottom: '20px',
  zIndex: '2147483647',
  fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
} as const;

const panelStyle = {
  width: '320px',
  borderRadius: '20px',
  overflow: 'hidden',
  background: '#fffdf8',
  boxShadow: '0 20px 50px rgba(40, 22, 14, 0.18)',
  border: '1px solid rgba(61, 35, 24, 0.12)',
  marginBottom: '12px'
} as const;

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '14px 16px',
  background: '#b8572f',
  color: 'white'
} as const;

const bodyStyle = {
  padding: '16px'
} as const;

const copyStyle = {
  margin: '0 0 16px',
  color: '#6f5a50',
  lineHeight: '1.5'
} as const;

const launcherStyle = {
  border: '0',
  borderRadius: '999px',
  background: '#1d130d',
  color: 'white',
  minWidth: '72px',
  minHeight: '48px',
  padding: '0 18px',
  cursor: 'pointer'
} as const;

const ctaStyle = {
  width: '100%',
  border: '0',
  borderRadius: '12px',
  background: '#b8572f',
  color: 'white',
  minHeight: '44px',
  cursor: 'pointer'
} as const;

const iconButtonStyle = {
  border: '0',
  background: 'transparent',
  color: 'white',
  cursor: 'pointer'
} as const;

render(<Widget />, document.getElementById('app')!);
