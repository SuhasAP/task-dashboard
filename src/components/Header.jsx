export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-3xl font-bold">📋 TaskHub</h1>

        <nav className="space-x-6">
          <a href="/" className="hover:text-blue-200 transition">
            Home
          </a>

          <a
            href="/dashboard"
            className="hover:text-blue-200 transition"
          >
            Dashboard
          </a>

          <a
            href="/profile"
            className="hover:text-blue-200 transition"
          >
            Profile
          </a>
        </nav>
      </div>
    </header>
  )
}