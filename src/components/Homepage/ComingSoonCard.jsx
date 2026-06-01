import React from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ComingSoonCard = ({ movie }) => {
  
  // 🟢 YAHAN POPUP KA LOGIC HAI
  const handleNotify = () => {
    toast.success(`Good Choice! you will be notified when "${movie?.title || 'This movie'}" is released! 🍿`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col border border-gray-200">
      <div className="relative">
        <img
          src={movie?.poster}
          alt={movie?.title}
          className="w-full h-[350px] object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x400?text=Coming+Soon";
          }}
        />
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-4 truncate text-center">
          {movie?.title}
        </h3>
        
        {/* 🟢 BUTTON PAR CLICK LAGA DIYA */}
        <button
          onClick={handleNotify}
          className="mt-auto w-full bg-[#cc0000] text-white py-2 rounded-md font-medium hover:bg-red-700 transition-colors shadow-sm"
        >
          Notify Me
        </button>
      </div>
    </div>
  );
};

export default ComingSoonCard;