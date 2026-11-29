import './LoadingScreen.css';

export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading Tayari">
      <span className="loading-screen__glow" aria-hidden="true" />
      <h1 className="loading-screen__logo">TAYARI</h1>
    </div>
  );
}
