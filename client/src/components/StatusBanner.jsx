export default function StatusBanner({ status, message }) {
  return (
    <div id="status-banner" className={` banner banner-${status}`}>
      <p>{message}</p>
    </div>
  );
}
