export default function UserDashboard({ profile }: { profile: any }) {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          My Account
        </h3>
        <p className="text-gray-600">
          Welcome back, {profile?.full_name || 'User'}! 
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl border border-blue-100 bg-blue-50/50 shadow-sm h-32 flex items-center justify-center text-blue-800 font-medium">My Current Bill</div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-32 flex items-center justify-center text-gray-400 font-medium">Payment History</div>
      </div>
    </div>
  )
}