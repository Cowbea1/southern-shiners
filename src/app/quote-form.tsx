
"use client";

export default function QuoteForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const email = form.get("email");
    const address = form.get("address");
    const service = form.get("service");
    const details = form.get("details");

    const subject = encodeURIComponent("New Southern Shiners Quote Request");

    const body = encodeURIComponent(
      `Name: ${name}
Phone: ${phone}
Email: ${email}
Property Address: ${address}
Service: ${service}

Additional Details:
${details}`
    );

    window.location.href =
      `mailto:lowkeylogan@yahoo.com?subject=${subject}&body=${body}`;
  }

  const inputStyle =
    "w-full rounded-lg border border-white/10 bg-[#202020] px-4 py-4 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500";

  return (
    <section id="quote" className="bg-[#111] px-6 py-24 md:px-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="font-black uppercase tracking-[0.3em] text-orange-500">
            Get Started
          </p>

          <h2 className="mt-4 text-4xl font-black uppercase md:text-6xl">
            REQUEST A <span className="text-orange-500">QUOTE.</span>
          </h2>

          <p className="mt-5 text-gray-400">
            Tell us a little about your property and what needs cleaning.
            Southern Shiners will follow up with you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#191919] p-6 shadow-2xl md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-bold">
                Full Name *
              </label>
              <input
                name="name"
                required
                placeholder="Your name"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Phone Number *
              </label>
              <input
                name="phone"
                type="tel"
                required
                placeholder="Your phone number"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Email Address *
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                className={inputStyle}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">
                Property Address *
              </label>
              <input
                name="address"
                required
                placeholder="Street, City, State"
                className={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              What service do you need? *
            </label>

            <select
              name="service"
              required
              defaultValue=""
              className={inputStyle}
            >
              <option value="" disabled>
                Select a service
              </option>
              <option value="Driveway Washing">Driveway Washing</option>
              <option value="House Washing">House Washing</option>
              <option value="Patio Cleaning">Patio Cleaning</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              Additional Details
            </label>

            <textarea
              name="details"
              rows={5}
              placeholder="Tell us more about the cleaning you need..."
              className={inputStyle}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-red-600 to-orange-500 px-8 py-5 font-black uppercase tracking-wider transition hover:-translate-y-1 hover:brightness-110"
          >
            Submit Quote Request →
          </button>

          <p className="text-center text-xs text-gray-500">
            Your information will be used to respond to your quote request.
          </p>
        </form>
      </div>
    </section>
  );
}
