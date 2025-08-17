export default function VolunteersPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-8">Volunteers</h1>
      
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">Volunteer Management</h2>
        <p className="text-gray-400 mb-4">
          Manage and view all volunteers across Calgary nonprofit organizations.
        </p>
        
        <div className="space-y-4">
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Active Volunteers</h3>
            <p className="text-gray-300">View and manage currently active volunteers</p>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Volunteer Applications</h3>
            <p className="text-gray-300">Review pending volunteer applications</p>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Volunteer Statistics</h3>
            <p className="text-gray-300">View detailed analytics and reports</p>
          </div>
        </div>
      </div>
    </>
  )
}