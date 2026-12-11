function Navbar() {
  return (
    <nav className="mx-auto mt-6 w-[640px] max-w-[calc(100%-2rem)] rounded-t-lg bg-gradient-to-r from-purple-700 to-indigo-600 px-8 py-7 shadow-md">
      <div className="flex items-center gap-3 text-white">
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
            width="20"
            x="2"
            y="3"
          />
          <path
            d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>

        <span className="text-2xl font-bold">Movie Survey</span>
      </div>
    </nav>
  )
}

export default Navbar
