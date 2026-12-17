import QuoteForm from "./quote-form";
const services = [
  {
    number: "01",
    name: "Driveway Washing",
    description: "Wash away dirt, grime, and buildup to refresh your driveway.",
    image: "/images/driveway-before-after.jpg",
  },
  {
    number: "02",
    name: "House Washing",
    description: "Give your home's exterior a cleaner, brighter appearance.",
    image: "/images/house-before-after.jpg",
  },
  {
    number: "03",
    name: "Patio Cleaning",
    description: "Refresh your outdoor living space with professional washing.",
    image: "/images/driveway-before-after.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* Top announcement */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-orange-500 px-4 py-2 text-center text-xs font-black uppercase tracking-[0.2em]">
        We will wash you from grime to shine!
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/95 px-5 backdrop-blur-md md:px-16">
        <div className="my-1 flex max-w-7xl items-center justify-between padding ">
          <a href="#" className="flex items-center">
            <img
            src="/images/southern_shiners_logo.png"
            alt="Southern Shiners Logo"
            className="h-20 w-auto object-contain"
            />
          </a>
          <div className="hidden items-center gap-9 text-sm font-bold uppercase tracking-wider md:flex">
            <a href="#services" className="transition hover:text-orange-400">
              Services
            </a>
            <a href="#gallery" className="transition hover:text-orange-400">
              Our Work
            </a>
            <a href="#about" className="transition hover:text-orange-400">
              About
            </a>
            <a href="#contact" className="transition hover:text-orange-400">
              Contact
            </a>
          </div>

          <a
            href="tel:4702146699"
            className="rounded-md bg-red-600 px-5 py-3 text-xs font-black uppercase tracking-wider transition hover:bg-orange-500"
          >
            Call Now
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative isolate min-h-[650px]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_40%,rgba(255,75,0,0.20),transparent_50%),radial-gradient(ellipse_at_10%_80%,rgba(190,0,0,0.20),transparent_45%)]" />

        <div className="absolute right-[-100px] top-10 -z-10 h-96 w-96 rounded-full border border-orange-500/10 blur-sm" />
        <div className="absolute right-[-50px] top-20 -z-10 h-72 w-72 rounded-full border border-red-500/20" />

        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-orange-400">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Professional Pressure Washing
            </div>

            <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight md:text-7xl">
              WE TURN
              <br />
              GRIME INTO
              <br />
              <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
                SHINE.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-400">
              From dirty driveways to exterior house washing,
              Southern Shiners is ready to help bring your
              property back to life.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#quote"
                className="rounded-md bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-black uppercase tracking-wide shadow-lg shadow-red-900/30 transition hover:-translate-y-1 hover:brightness-110"
              >
                Get a Quote →
              </a>

              <a
                href="#services"
                className="rounded-md border border-white/20 px-8 py-4 font-bold uppercase tracking-wide transition hover:border-orange-500 hover:text-orange-400"
              >
                Our Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-7 text-xs font-bold uppercase tracking-wider text-gray-400">
              <span>Reliable Service</span>
              <span className="text-orange-500">✦</span>
              <span>Affordable Prices</span>
              <span className="text-orange-500">✦</span>
              <span>Quality Results</span>
            </div>
          </div>

          {/* Actual business logo */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-full bg-orange-600/20 blur-[90px]" />
            <div className="relative rounded-2xl border border-orange-500/30 bg-black/70 p-3 shadow-2xl shadow-red-950/40">
              <img
                src="/images/southern-shiners-logo.jpg"
                alt="Southern Shiners original business logo"
                className="w-full rounded-xl object-contain"
              />
              <div className="mt-3 border-t border-white/10 py-4 text-center">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">
                  From Grime to Shine
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-y border-white/10 bg-[#111] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-500">
              What We Do
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase md:text-6xl">
              OUR SERVICES<span className="text-red-600">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-gray-400">
              Quality pressure washing to help your property look its best.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#191919] transition hover:-translate-y-2 hover:border-orange-500/60"
              >
                <div className="relative overflow-hidden bg-black">
                  <img
                    src={service.image}
                    alt={`${service.name} before and after example`}
                    className="h-64 w-full object-contain transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded bg-red-600 px-3 py-1 text-xs font-black">
                    {service.number}
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-black uppercase">
                    {service.name}
                  </h3>
                  <p className="mt-4 leading-7 text-gray-400">
                    {service.description}
                  </p>
                  <a
                    href="#quote"
                    className="mt-7 inline-block text-sm font-black uppercase tracking-wider text-orange-400 transition hover:text-red-500"
                  >
                    Request a Quote →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Before and after gallery */}
      <section id="gallery" className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-500">
              The Difference
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase md:text-6xl">
              FROM BEFORE
              <br />
              <span className="text-orange-500">TO AFTER.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              See examples of the cleaning transformations featured
              in Southern Shiners' promotional material.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] p-3">
              <img
                src="/images/driveway-before-after.jpg"
                alt="Driveway pressure washing before and after"
                className="w-full rounded-lg object-contain"
              />
              <h3 className="mt-5 px-3 pb-3 text-xl font-black uppercase">
                Driveway Transformation
              </h3>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] p-3">
              <img
                src="/images/house-before-after.jpg"
                alt="House washing before and after"
                className="w-full rounded-lg object-contain"
              />
              <h3 className="mt-5 px-3 pb-3 text-xl font-black uppercase">
                House Washing
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden bg-[#151515] px-6 py-24 md:px-16">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <img
            src="/images/southern_shiners_logo.png"
            alt="Southern Shiners"
            className="mx-auto mb-8 w-52 object-contain "
          />

          <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-500">
            Who We Are
          </p>

          <h2 className="mt-5 text-4xl font-black uppercase md:text-5xl">
            RELIABLE SERVICE.
            <br />
            <span className="text-orange-500">QUALITY RESULTS.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            Southern Shiners provides pressure washing services
            for driveways, patios, and houses. Our goal is simple:
            wash away the grime and help your property shine.
          </p>
        </div>
      </section>
      <QuoteForm />
      {/* Contact */}
      <section id="contact" className="relative px-6 py-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.16),transparent_65%)]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-500">
            Let's Get Started
          </p>

          <h2 className="mt-5 text-4xl font-black uppercase leading-tight md:text-6xl">
            READY TO MAKE
            <br />
            IT <span className="text-orange-500">SHINE?</span>
          </h2>

          <p className="mt-6 text-gray-400">
            Contact Southern Shiners today to discuss your pressure washing needs.
          </p>

          <a
            href="tel:4702146699"
            className="mt-10 inline-block rounded-md bg-gradient-to-r from-red-600 to-orange-500 px-10 py-5 text-lg font-black uppercase tracking-wider shadow-xl shadow-red-950/40 transition hover:-translate-y-1"
          >
            Call 470-214-6699
          </a>

          <div className="mt-9 space-y-3">
            <p className="text-sm font-bold uppercase tracking-wider text-gray-500">
              Email
            </p>
            <a
              href="mailto:lowkeylogan@yahoo.com"
              className="text-lg font-semibold text-white transition hover:text-orange-400"
            >
              lowkeylogan@yahoo.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        
          <p className="text-center text-xs font-bold uppercase tracking-wider text-gray-500">
            © {new Date().getFullYear()} Southern Shiners. All rights reserved.
          </p>

          <a
            href="tel:4702146699"
            className="font-black text-orange-500 transition hover:text-red-500"
          >
            470-214-6699
          </a>
        </div>
      </footer>
    </main>
  );
}
