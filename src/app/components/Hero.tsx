"use client";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black mb-4 text-[--color-gold] animate-fade-in">
          Appstorius
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-[--color-red] animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Innovations
        </h2>

        <p className="text-xl md:text-2xl mb-6 text-[--color-green] animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Custom software that makes a difference
        </p>

        <p className="text-lg text-[--color-gold]/60 max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Building real-time systems, offline-first applications, and innovative solutions
          for complex business problems.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <a
            href="#projects"
            className="btn-glow px-8 py-4 bg-[--color-gold] text-black font-bold rounded-lg"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="btn-glow px-8 py-4 border-2 border-[--color-red] text-[--color-red] font-bold rounded-lg hover:bg-[--color-red] hover:text-white"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
