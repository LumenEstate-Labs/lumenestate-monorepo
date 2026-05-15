export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900">LumenEstate Dashboard</h1>
      <p className="mt-2 text-gray-500">Manage your real estate assets on Stellar/Soroban.</p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {["Properties", "Transactions", "Portfolio"].map((card) => (
          <div key={card} className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-700">{card}</h2>
            <p className="mt-1 text-sm text-gray-400">Coming soon</p>
          </div>
        ))}
      </div>
    </main>
  );
}
