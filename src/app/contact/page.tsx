export default function ContactPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-600 via-red-600 to-orange-500 px-6">
      <h1 className="text-5xl font-extrabold text-white mb-8">Contact Me</h1>

      <form className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-md space-y-4 text-white">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg bg-white/20 border-none focus:ring-2 focus:ring-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg bg-white/20 border-none focus:ring-2 focus:ring-white"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-3 rounded-lg bg-white/20 border-none focus:ring-2 focus:ring-white"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-white/30 text-white py-3 rounded-lg shadow-lg hover:bg-white/40 transition"
        >
          Send Message
        </button>
      </form>

      <a
        href="/"
        className="mt-6 px-6 py-3 bg-black/30 text-white rounded-full shadow hover:bg-black/50 transition"
      >
        Back to Home
      </a>
    </section>
  );
}
