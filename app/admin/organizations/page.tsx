export default function OrganizationsPage() {
  return (
    <>
      <h1 className="text-3xl font-bold text-white mb-8">Organizations</h1>
      
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4">Organization Management</h2>
        <p className="text-gray-400 mb-4">
          Manage and view all Calgary nonprofit organizations in the platform.
        </p>
        
        <div className="space-y-4">
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Active Organizations</h3>
            <p className="text-gray-300">View and manage currently active organizations</p>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Pending Approvals</h3>
            <p className="text-gray-300">Review organizations awaiting approval</p>
          </div>
          
          <div className="bg-gray-700 p-4 rounded-lg">
            <h3 className="text-lg font-medium text-white mb-2">Organization Statistics</h3>
            <p className="text-gray-300">View detailed analytics and reports</p>
          </div>
        </div>
      </div>
    </>
  )
}