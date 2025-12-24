export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden">
      <iframe
        src="/parallax.html"
        frameBorder={0}
        className="w-full h-full border-0"
        style={{
          width: '100vw',
          height: '100vh',
          border: 'none',
          margin: 0,
          padding: 0,
          overflow: 'hidden',
        }}
        allowFullScreen
      />
    </div>
  );
}
