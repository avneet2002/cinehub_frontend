import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { formatDate } from "../../constants/formatDate";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { toFetchShowtimes } from "../../store/showtimeSlice";

const AdminShowtimeItem = ({ item }) => {
  const movies = useSelector((state) => state.movie.movies);
  const movie = movies.find((movie) => movie._id === item.movieId);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 🟢 EDIT FUNCTION
  const handleEdit = () => {
    navigate(`/admin/edit-showtime/${item._id}`);
  };

  // 🔴 DELETE FUNCTION
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this showtime?")) {
      try {
        await axios.delete(`https://cinehub-api-backend.onrender.com/api/showtime/${item._id}`);
        toast.success("Showtime deleted successfully!");
        
        // Delete hone ke baad table refresh karne ke liye Redux update
        const response = await axios.get("https://cinehub-api-backend.onrender.com/api/showtime");
        dispatch(toFetchShowtimes(response.data));
      } catch (error) {
        toast.error(error.response?.data?.message || "Error deleting showtime");
      }
    }
  };

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <img
              className="h-10 w-10 rounded-md object-cover"
              src={movie?.poster}
              alt=""
            />
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {movie?.title}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {item?.hall}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {item?.startTime}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {formatDate(item?.date)}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {`${Math.floor(movie?.duration / 60)}h ${movie?.duration % 60}m`}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        ₹{item.price}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-indigo-600 h-2.5 rounded-full"
            style={{
              width: `${
                (item.bookedSeats.length / item.availableSeats) * 100
              }%`,
            }}></div>
        </div>
        <span className="text-xs mt-1 block">
          {item.bookedSeats.length}/{item.availableSeats}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full`}>
          {item.status || "status"}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        {/* 🟢 Yahan onClick laga diya */}
        <button 
          onClick={handleEdit}
          className="px-4 py-2 mr-3 text-sm font-semibold text-indigo-600 border border-indigo-600 rounded hover:bg-indigo-600 hover:text-white transition duration-200">
          Edit
        </button>
        {/* 🔴 Yahan onClick laga diya */}
        <button 
          onClick={handleDelete}
          className="px-4 py-2 text-sm font-semibold text-red-600 border border-red-600 rounded hover:bg-red-600 hover:text-white transition duration-200">
          Delete
        </button>
      </td>
    </tr>
  );
};

export default AdminShowtimeItem;