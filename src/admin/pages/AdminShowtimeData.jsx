import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"; // 🟢 useDispatch import kiya
import { toast } from "react-toastify";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import AdminAddShowtimeTime from "../components/AdminAddShowtimeTime";
import { halls } from "../../constants/hall";
import { toFetchShowtimes } from "../../store/showtimeSlice"; // 🟢 Redux action import kiya

const AdminShowtimeData = ({ isEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch(); // 🟢 Dispatch initialize kiya

  const movies = useSelector((state) => state.movie.movies);
  const theaters = useSelector((state) => state.theater.theaters);
  const screens = useSelector((state) => state.screen.screens);
  const showtimes = useSelector((state) => state.showtime.showtimes);

  const [formData, setFormData] = useState({
    movieId: "",
    theaterId: "",
    screenId: "",
    hall: "",
    date: "",
    price: "",
    availableSeats: "",
  });
  
  const [availableTime, setAvailableTime] = useState([
    { startTime: "", endTime: "" },
  ]);

  useEffect(() => {
    if (isEdit && id && showtimes.length > 0) {
      const existingShowtime = showtimes.find((s) => s._id === id);
      if (existingShowtime) {
        setFormData({
          movieId: existingShowtime.movieId || "",
          theaterId: existingShowtime.theaterId || "",
          screenId: existingShowtime.screenId || "",
          hall: existingShowtime.hall || "",
          date: existingShowtime.date ? existingShowtime.date.substring(0, 10) : "",
          price: existingShowtime.price || "",
          availableSeats: existingShowtime.availableSeats || "",
        });
        setAvailableTime([
          { startTime: existingShowtime.startTime || "", endTime: existingShowtime.endTime || "" },
        ]);
      }
    }
  }, [isEdit, id, showtimes]);

  const handleAddTime = () => {
    setAvailableTime((prev) => [...prev, { startTime: "", endTime: "" }]);
  };

  const handleRemoveTime = (index) => {
    setAvailableTime((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : prev
    );
  };

  const handleTimeChange = (index, field, value) => {
    setAvailableTime((prev) =>
      prev.map((time, i) => (i === index ? { ...time, [field]: value } : time))
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        const updatePayload = {
          ...formData,
          startTime: availableTime[0].startTime,
          endTime: availableTime[0].endTime,
        };
        await axios.put(`https://cinehub-api-backend.onrender.com/api/showtime/${id}`, updatePayload);
        
        // 🟢 NAYA ADD KIYA: Update hone ke turant baad naya data fetch karke Redux ko do
        const response = await axios.get("https://cinehub-api-backend.onrender.com/api/showtime");
        dispatch(toFetchShowtimes(response.data));

        toast.success("Showtime updated successfully!");
        navigate("/admin/list-showtimes");
      } else {
        const newShowtime = {
          ...formData,
          times: availableTime,
        };
        const response = await axios.post(`https://cinehub-api-backend.onrender.com/api/showtime`, newShowtime);
        
        // 🟢 NAYA ADD KIYA: Create hone ke baad bhi data fetch karke Redux ko do
        const getResponse = await axios.get("https://cinehub-api-backend.onrender.com/api/showtime");
        dispatch(toFetchShowtimes(getResponse.data));

        toast.success(response.data.message);
        navigate("/admin/list-showtimes");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-8">
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {isEdit ? "Edit Showtime" : "Create Multiple Showtimes"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Movie</label>
              <select name="movieId" onChange={handleChange} value={formData.movieId} className="w-full px-3 py-2 border rounded-md">
                <option disabled value="">-- Select movie --</option>
                {movies.map((movie) => (<option key={movie._id} value={movie._id}>{movie.title}</option>))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Theater</label>
              <select name="theaterId" onChange={handleChange} value={formData.theaterId} className="w-full px-3 py-2 border rounded-md">
                <option disabled value="">-- Select Theater --</option>
                {theaters.map((theater) => (<option key={theater._id} value={theater._id}>{theater.name}</option>))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Screen</label>
              <select name="screenId" onChange={handleChange} value={formData.screenId} className="w-full px-3 py-2 border rounded-md">
                <option disabled value="">-- Select Screen --</option>
                {screens.map((screen) => (<option key={screen._id} value={screen._id}>{screen.name}</option>))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cinema Hall</label>
              <select name="hall" onChange={handleChange} value={formData.hall} className="w-full px-3 py-2 border rounded-md">
                <option disabled value="">-- Select Hall --</option>
                {halls.map((hall) => (<option key={hall} value={hall}>{hall}</option>))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="date" name="date" onChange={handleChange} value={formData.date} className="w-full px-3 py-2 border rounded-md" />
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Showtimes</h3>
            <div className="space-y-4">
              <table className="w-full border rounded-md shadow-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left text-sm font-medium p-2">Start Time</th>
                    <th className="text-left text-sm font-medium p-2">End Time</th>
                    {!isEdit && <th className="text-left text-sm font-medium p-2">Action</th>}
                  </tr>
                </thead>
                <tbody>
                  {availableTime.map((time, index) => (
                    <AdminAddShowtimeTime
                      key={index}
                      time={time}
                      index={index}
                      handleTimeChange={handleTimeChange}
                      handleRemoveTime={handleRemoveTime}
                      isEdit={isEdit}
                    />
                  ))}
                </tbody>
              </table>

              {!isEdit && (
                <button type="button" onClick={handleAddTime} className="flex items-center text-blue-600 text-sm mt-2">
                  + Add Another Showtime
                </button>
              )}
            </div>
          </div>

          <div className="border-t pt-6">
            <label className="text-lg font-medium text-gray-800">Ticket Price (₹)</label>
            <input type="number" name="price" onChange={handleChange} value={formData.price} className="w-full mt-2 px-3 py-2 border rounded-md" />

            <div className="pt-6">
              <label className="text-lg font-medium text-gray-800">Available Seats</label>
              <input type="number" name="availableSeats" onChange={handleChange} value={formData.availableSeats} className="w-full mt-2 px-3 py-2 border rounded-md" />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 border rounded-md text-sm bg-white">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-md text-sm text-white bg-blue-600">
              {isEdit ? "Update Showtime" : "Save All Showtimes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminShowtimeData;