export default function AdminDashboard({ profile }: { profile: any }) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Admin Control Center
        </h3>
        <p className="text-gray-600">
          Welcome back, {profile?.full_name || 'Admin'}! Your role is currently set to: <span className="font-semibold text-blue-600">{profile?.role}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-32 flex items-center justify-center text-gray-400 font-medium">Total Unpaid Bills</div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-32 flex items-center justify-center text-gray-400 font-medium">Active Members</div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-32 flex items-center justify-center text-gray-400 font-medium">System Activity</div>
      </div>
    </div>
  )
}