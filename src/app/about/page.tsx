export default function AboutPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-600 via-teal-600 to-cyan-600 text-white px-6 py-12">
      <h1 className="text-5xl font-extrabold mb-10">About Me</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">🎓 Education</h2>
          <p></p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">💻 Skills</h2>
          <ul className="space-y-2">
            <li>YouTube Content</li>
            <li>Facebook Page Handling</li>
            <li>WhatsApp Group Management</li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3">🌙 Hobbies</h2>
          <p>Masjid jana, Quran aur Namaz, AI seekhna.</p>
        </div>
      </div>
    </section>
  );
}
