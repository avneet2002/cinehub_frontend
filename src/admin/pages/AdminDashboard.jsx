import React from "react";
import { useSelector } from "react-redux";

const AdminDashboard = () => {
  // Live data from Redux
  const bookings = useSelector((state) => state.booking.bookings || []);
  const movies = useSelector((state) => state.movie.movies || []);
  const showtimes = useSelector((state) => state.showtime.showtimes || []);

  // Live Calculations
  const totalSales = bookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
  const totalTicketsSold = bookings.reduce((sum, booking) => sum + (booking.ticket?.length || 0), 0);
  const activeMoviesCount = movies.length;
  
  const totalSeats = showtimes.reduce((sum, show) => sum + (show.availableSeats || 0), 0);
  const bookedSeats = showtimes.reduce((sum, show) => sum + (show.bookedSeats?.length || 0), 0);
  const occupancyRate = totalSeats === 0 ? 0 : Math.round((bookedSeats / totalSeats) * 100);

  return (
    <div>
      <div className="bg-white shadow-sm p-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Dashboard Overview
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Today's Sales</p>
              <p className="text-2xl font-bold mt-1">₹{totalSales.toLocaleString('en-IN')}</p>
            </div>
            <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
              +12%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Tickets Sold
              </p>
              <p className="text-2xl font-bold mt-1">{totalTicketsSold.toLocaleString('en-IN')}</p>
            </div>
            <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
              +5%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Movies</p>
              <p className="text-2xl font-bold mt-1">{activeMoviesCount}</p>
            </div>
            <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">
              -2
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Occupancy Rate
              </p>
              <p className="text-2xl font-bold mt-1">{occupancyRate}%</p>
            </div>
            <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">
              +3%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;