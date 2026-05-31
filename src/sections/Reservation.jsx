import { useState } from "react";

function Reservation() {
  const [message, setMessage] = useState("");

  return (
    <section id="reservation" className="px-8 py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Reserve Your Table
        </h2>

        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("🎉 Table Reserved Successfully!");
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <input
            type="number"
            placeholder="Number of Guests"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <input
            type="date"
            className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
          />

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-orange-500 font-semibold hover:scale-105 transition"
          >
            Reserve Table
          </button>

          {message && (
            <p className="text-green-500 text-center font-semibold text-lg">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Reservation;