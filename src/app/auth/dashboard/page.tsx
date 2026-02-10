export default function Dashboard() {
  return (
    <div className="p-4 md:p-8 pt-20 bg-slate-900 min-h-screen">
      <h1 className="text-3xl font-bold text-white mb-8">Mall Dashboard</h1>
      
      {/* 3D-style Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Sales", val: "$12,450", color: "from-blue-500" },
          { label: "Active Orders", val: "45", color: "from-purple-500" },
          { label: "New Customers", val: "128", color: "from-emerald-500" },
          { label: "Stock Alerts", val: "3", color: "from-red-500" }
        ].map((stat, i) => (
          <div key={i} className={`p-6 rounded-3xl bg-gradient-to-br ${stat.color} to-black/20 border border-white/10 shadow-xl hover:scale-105 transition-transform`}>
            <p className="text-white/70 text-sm font-medium">{stat.label}</p>
            <p className="text-white text-3xl font-bold mt-2">{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Product Management Table (Responsive) */}
      <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl">
        <table className="w-full text-left text-white">
          <thead className="bg-white/5 uppercase text-xs">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            <tr>
              <td className="p-4">N1 Luxury Watch</td>
              <td className="p-4">$299</td>
              <td className="p-4 text-green-400">In Stock</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}