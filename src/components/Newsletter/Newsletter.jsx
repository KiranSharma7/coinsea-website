import React from "react";

export default function Newsletter() {
  return (
    <section aria-label="Newsletter" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden p-12 sm:p-16" style={{ backgroundColor: "var(--color-primary)" }}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <div>
              <span
                className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl"
                style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}
              >
                Read the best crypto stories of the day in less than 5 minutes
              </span>
              <p className="text-lg text-white">Subscribe to get it daily in your inbox.</p>
            </div>
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="sr-only">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="First Name"
                    className="w-full border-b-2 border-white bg-transparent px-0 py-3 text-white outline-none placeholder:text-white/90 focus:border-white"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Email"
                    className="w-full border-b-2 border-white bg-transparent px-0 py-3 text-white outline-none placeholder:text-white/90 focus:border-white"
                  />
                </div>
              </div>
              <button type="submit" className="w-full cursor-pointer bg-white py-4 text-center text-lg font-semibold transition hover:bg-white/95" style={{ color: "var(--color-primary)" }}>
                Subscribe now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
