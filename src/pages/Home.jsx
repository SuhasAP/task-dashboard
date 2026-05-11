export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to TaskHub
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          Organize your tasks, boost your productivity,
          and achieve your goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">✅</div>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Easy to Use
            </h3>

            <p className="text-gray-600">
              Create and manage tasks with a simple,
              intuitive interface.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">⚡</div>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Fast & Responsive
            </h3>

            <p className="text-gray-600">
              Built with React for lightning-fast performance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <div className="text-4xl mb-4">☁️</div>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Cloud Backed
            </h3>

            <p className="text-gray-600">
              Your data is saved securely in the cloud.
            </p>
          </div>

        </div>

        <a
          href="/dashboard"
          className="inline-block mt-12 px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-lg"
        >
          Get Started →
        </a>
      </div>
    </div>
  );
}