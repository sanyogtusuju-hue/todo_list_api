export default function Banner({ kind = 'error', children, onClose }) {
  if (!children) return null;
  return (
    <div className={`banner banner-${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {onClose && <button className="banner-x" onClick={onClose} aria-label="Dismiss message">×</button>}
    </div>
  );
}
