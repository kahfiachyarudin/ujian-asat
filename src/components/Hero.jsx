import Gambar from "../assets/hero.jpg"

export default function Hero() {
  return (
    <section className="flex-1 flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center">
        <div className="relative w-fit mx-auto mb-8">
          <div className="absolute inset-0 bg-amber-400/30 blur-2xl rounded-full"></div>

          <img src={Gambar} alt="Avatar" className="relative w-32 h-32 rounded-full border-2 border-amber-400"/>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-5">
          Muhammad Kahfi Achyarudin
        </h1>

        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-zinc-900 border border-zinc-700 mb-6">
          <span className="w-2 h-2 rounded-full bg-amber-400"></span>

          <span className="text-zinc-300 text-sm">
            Backend Developer &
          </span>

          <span className="text-amber-400 font-semibold text-sm">
            Open Source Enthusiast
          </span>
        </div>

        <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Backend Developer and Open Source Enthusiast who enjoys building web
            applications with Laravel, Node.js, and modern web technologies.
            Continuously learning software engineering, exploring backend architecture,
            and contributing to projects that create meaningful impact.
        </p>

        <div className="flex justify-center gap-4 mt-10">
          <button className="px-8 py-3 rounded-xl bg-amber-400 text-black font-semibold hover:bg-amber-300 transition">
            Get In Touch
          </button>

          <button className="px-8 py-3 rounded-xl bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 transition">
            View Projects
          </button>
        </div>
      </div>
    </section>
  );
}