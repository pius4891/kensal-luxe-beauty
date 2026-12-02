import { useState, useEffect } from "react";
import { LogOut, RefreshCw, Calendar, User, Mail, Phone, Scissors, Trash2, CheckCircle2, Clock } from "lucide-react";

type Booking = {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
  created_at: string;
};

export function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const ADMIN_PASSWORD = "kensal123"; 

  const fetchBookings = async () => {
    setLoading(true);
    try {
      // UPDATED TO LIVE RENDER URL
      const res = await fetch("https://kensal-luxe-beauty.onrender.com/api/bookings", {
        headers: { "x-admin-secret": "kensal-admin-2024" },
      });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    try {
      // UPDATED TO LIVE RENDER URL
      const res = await fetch(`https://kensal-luxe-beauty.onrender.com/api/bookings/${id}`, {
        method: "DELETE",
        headers: { "x-admin-secret": "kensal-admin-2024" },
      });
      if (res.ok) {
        setBookings(bookings.filter((b) => b.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) fetchBookings();
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfaf7]">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-100">
          <h2 className="text-2xl font-semibold mb-6 text-center text-[#1e1c1c]">Admin Login</h2>
          {error && <p className="text-red-500 text-center mb-4 text-sm bg-red-50 p-2 rounded-lg">{error}</p>}
          <input
            type="password"
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#c7a55b] focus:outline-none mb-4"
          />
          <button type="submit" className="w-full bg-[#c7a55b] text-white py-3 rounded-xl hover:bg-[#b8944a] transition font-medium">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfaf7] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-[#1e1c1c]">Booking Dashboard</h1>
            <p className="text-gray-500">Manage your salon appointments</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchBookings} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition text-gray-700 shadow-sm">
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition shadow-sm">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#c7a55b]/10 flex items-center justify-center text-[#c7a55b]">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Bookings</p>
              <h3 className="text-2xl font-bold text-[#1e1c1c]">{bookings.length}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending</p>
              <h3 className="text-2xl font-bold text-[#1e1c1c]">{bookings.length}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-500 text-sm font-medium">Confirmed</p>
              <h3 className="text-2xl font-bold text-[#1e1c1c]">0</h3>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        {bookings.length === 0 && !loading ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No bookings yet.</p>
            <p className="text-gray-400 text-sm mt-1">When clients book, they will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-6 lg:items-center justify-between hover:shadow-md transition-shadow group">
                
                {/* Customer Info */}
                <div className="space-y-2 min-w-[200px]">
                  <div className="flex items-center gap-2 text-[#1e1c1c] font-semibold text-lg">
                    <User className="w-5 h-5 text-[#c7a55b]" />
                    {booking.name}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Phone className="w-4 h-4 text-gray-400" /> {booking.phone}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Mail className="w-4 h-4 text-gray-400" /> {booking.email}
                  </div>
                </div>

                {/* Service Info */}
                <div className="space-y-2 min-w-[150px]">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#fdfaf7] border border-[#c7a55b]/20 rounded-full font-medium text-[#c7a55b] text-sm capitalize">
                    <Scissors className="w-3.5 h-3.5" />
                    {booking.service}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" /> 
                    {booking.date || "No date"}
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-gray-50 p-4 rounded-xl max-w-sm w-full text-sm text-gray-600">
                  <span className="font-medium text-gray-800 block mb-1">Notes:</span>
                  {booking.message || <span className="text-gray-400 italic">None</span>}
                </div>

                {/* Meta & Actions */}
                <div className="flex flex-col items-end gap-3 min-w-[120px]">
                  <div className="text-xs text-gray-400 text-right">
                    Booked:<br/>
                    {new Date(booking.created_at).toLocaleDateString()}
                  </div>
                  <button 
                    onClick={() => handleDelete(booking.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete booking"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}