import React from "react";
import { useSelector } from "react-redux";

const ReportsPage = () => {
  const bookings = useSelector((state) => state.booking.bookings || []);
  const movies = useSelector((state) => state.movie.movies || []);
  const showtimes = useSelector((state) => state.showtime.showtimes || []);

  // Logic: Movie wise revenue calculate karna
  const reportData = movies.map((movie) => {
    // Is movie ke saare showtimes dhundho
    const movieShowtimes = showtimes.filter((s) => s.movieId === movie._id);
    
    // In showtimes ki saari bookings dhundho
    const movieBookings = bookings.filter((b) => 
      movieShowtimes.some((s) => s._id === b.showtimeId)
    );

    // Revenue aur total tickets count karo
    const revenue = movieBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    const tickets = movieBookings.reduce((sum, b) => sum + (b.ticket?.length || 0), 0);

    return { title: movie.title, revenue, tickets };
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Sales & Booking Reports</h1>
      
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Movie Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets Sold</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {reportData.map((item, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-600">{item.tickets}</td>
                <td className="px-6 py-4 whitespace-nowrap font-semibold text-green-600">₹{item.revenue.toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;