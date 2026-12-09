export default function StatusBanner({ status, message }) {
  return (
    <div id="status-banner" className={status}>
      <p>{message}</p>
    </div>
  );
}
