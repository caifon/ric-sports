export function PageBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(145deg, #14C65D 0%, #006845 38%, #001A33 72%, #001019 100%)",
        }}
      />
      <div
        className="absolute -left-1/4 top-1/3 h-px w-[80%] rotate-[-8deg] bg-gradient-to-r from-transparent via-[#FDFD33]/40 to-transparent blur-[1px]"
        aria-hidden
      />
      <div
        className="absolute left-[10%] top-[22%] h-[38%] w-[55%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,253,51,0.12)_0%,transparent_65%)] blur-3xl"
        aria-hidden
      />
      <svg
        className="absolute -right-8 top-0 h-[min(52vh,420px)] w-[min(55vw,520px)] opacity-[0.35] sm:right-0"
        viewBox="0 0 400 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <pattern
            id="circuit"
            x="0"
            y="0"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 20h16M24 20h16M20 0v16M20 24v16"
              stroke="#D4AF37"
              strokeOpacity="0.55"
              strokeWidth="0.8"
            />
            <circle cx="20" cy="20" r="2" fill="#FDFD33" fillOpacity="0.35" />
          </pattern>
          <linearGradient id="goldFade" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#FDFD33" stopOpacity="0.5" />
            <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
        <rect
          width="100%"
          height="100%"
          fill="url(#goldFade)"
          style={{ mixBlendMode: "screen" }}
        />
      </svg>
      <svg
        className="absolute right-0 top-0 h-[min(48vh,380px)] w-[min(48vw,400px)] opacity-[0.22]"
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden
      >
        <defs>
          <pattern
            id="goalnet"
            x="0"
            y="0"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0l28 28M28 0L0 28"
              stroke="white"
              strokeOpacity="0.12"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <path
          d="M40 20h240v200c0 40-60 70-120 80-60-10-120-40-120-80V20z"
          fill="url(#goalnet)"
          stroke="rgba(253,253,51,0.15)"
          strokeWidth="0.5"
        />
      </svg>
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,26,51,0.9)_0%,transparent_55%)]"
        aria-hidden
      />
    </div>
  );
}
