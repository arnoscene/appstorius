export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[--color-gold] mb-4">
          Get In Touch
        </h2>
        <p className="text-[--color-gold]/60 mb-12 max-w-2xl mx-auto">
          Have a project in mind? Let's build something great together.
        </p>

        <div className="flex flex-wrap justify-center gap-4 stagger">
          <a
            href="mailto:hello@appstorius.com"
            className="glass rounded-xl px-6 py-4 card-hover flex items-center gap-3"
          >
            <span className="text-[--color-red]">✉</span>
            <span className="text-[--color-gold]">hello@appstorius.com</span>
          </a>

          <a
            href="https://github.com/appstorius"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl px-6 py-4 card-hover flex items-center gap-3"
          >
            <span className="text-[--color-green]">⌘</span>
            <span className="text-[--color-gold]">GitHub</span>
          </a>

          <a
            href="https://linkedin.com/company/appstorius"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl px-6 py-4 card-hover flex items-center gap-3"
          >
            <span className="text-[--color-gold]">in</span>
            <span className="text-[--color-gold]">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
