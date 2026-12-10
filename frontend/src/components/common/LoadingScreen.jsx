import ideaLogo from '../../assets/logo.png';

export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      role="status"
      aria-live="polite"
      aria-label="Loading website content"
    >
      <img
        src={ideaLogo}
        alt="IDEA"
        className="h-20 w-20 animate-[spin_3s_linear_infinite] object-contain"
      />
    </div>
  );
}

export default LoadingScreen;
