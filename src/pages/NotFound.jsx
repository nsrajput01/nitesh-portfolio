import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#080812] flex items-center justify-center px-6 text-white">

      <div className="text-center max-w-xl">

        <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold mt-6">
          Lost in the Digital Space?
        </h2>

        <p className="text-gray-400 mt-4 leading-relaxed">
          Looks like the page you're looking for doesn't exist,
          has been moved, or is temporarily unavailable.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 font-semibold hover:scale-105 transition"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>

        <p className="text-gray-600 text-xs mt-16 tracking-widest">
          NITESH SINGH · PORTFOLIO
        </p>

      </div>
    </div>
  );
}