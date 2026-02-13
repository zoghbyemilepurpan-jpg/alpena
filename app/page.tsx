export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">
        Alpena Fleet Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold">🚛 Vehicles in Service</h2>
          <p className="text-3xl mt-4 font-bold text-blue-600">128</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold">🛠 Open Work Orders</h2>
          <p className="text-3xl mt-4 font-bold text-orange-500">14</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold">❄ Active Cooling Units</h2>
          <p className="text-3xl mt-4 font-bold text-green-600">87</p>
        </div>
      </div>

      <div className="mt-10">
        <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition">
          Login
        </button>
      </div>
    </main>
  );
}
