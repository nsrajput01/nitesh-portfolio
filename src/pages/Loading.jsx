export default function Loading() {
  return (
    <div className="min-h-screen bg-[#080812] flex flex-col items-center justify-center text-white">

      {/* Logo */}
      <h1 className="text-4xl font-bold tracking-wider">
        NITESH<span className="text-violet-500">.</span>
      </h1>

      <p className="text-gray-400 mt-3 text-sm tracking-[4px]">
        PORTFOLIO
      </p>

      {/* Loading Animation */}
      <div className="flex gap-2 mt-10">
        <span className="loading-dot"></span>
        <span className="loading-dot"></span>
        <span className="loading-dot"></span>
      </div>

      <p className="text-gray-500 text-xs mt-5 tracking-widest">
        INITIALIZING EXPERIENCE...
      </p>

      <style>{`
        .loading-dot {
          width: 9px;
          height: 9px;
          background: #8b5cf6;
          border-radius: 50%;
          animation: loading 1s infinite ease-in-out;
        }

        .loading-dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .loading-dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes loading {
          0%, 80%, 100% {
            transform: scale(0.5);
            opacity: 0.4;
          }
          40% {
            transform: scale(1.2);
            opacity: 1;
          }
        }
      `}</style>

    </div>
  );
}