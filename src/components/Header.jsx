export default function Header() {
  return (
    <header className="border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">
          M<span className="text-amber-400">.</span> Kahfi
        </h1>

        <nav>
          <ul className="flex gap-8 text-sm">
            <li>
              <a href="#" className="text-zinc-400 hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-400 hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-400 hover:text-white transition">
                Projects
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}