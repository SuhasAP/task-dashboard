export default function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">

        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Profile
        </h2>

        <div className="space-y-4">

          <div className="border-b pb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              User Information
            </h3>

            <p className="text-gray-600 mt-2">
              Welcome to your TaskHub profile!
            </p>
          </div>

          <div className="border-b pb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Statistics
            </h3>

            <p className="text-gray-600 mt-2">
              Track your productivity and task completion rates.
            </p>
          </div>

          <div className="pb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Settings
            </h3>

            <p className="text-gray-600 mt-2">
              Customize your TaskHub experience.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}