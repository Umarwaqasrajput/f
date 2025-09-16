// src/app/page.tsx
export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-screen px-6 py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
        Welcome to My Stylish Project
      </h1>

      <p className="text-gray-600 max-w-2xl mb-8">
        Ye mera Home Page hai. Yahan se aap About aur Contact pages pe ja sakte ho.
      </p>

      <div className="flex gap-4 mb-10">
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
        >
          About
        </a>
        <a
          href="/contact"
          className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition"
        >
          Contact
        </a>
      </div>

      <div>
        <img
          src="/f.jpg"
          alt="My Picture"
          className="w-50 h-auto rounded-2xl shadow-xl border-4 border-gray-200"
        />
      </div>
    </section>
  );
}
