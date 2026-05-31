function Contact() {
  return (
    <section id="contact" className="px-8 py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Get In Touch
            </h3>

            <p className="text-gray-400 mb-4">
              📍 123 Food Street, New York
            </p>

            <p className="text-gray-400 mb-4">
              📞 +1 234 567 890
            </p>

            <p className="text-gray-400">
              📧 contact@foodie.com
            </p>
          </div>

          <form className="space-y-4">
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

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-orange-500 font-semibold hover:scale-105 transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;