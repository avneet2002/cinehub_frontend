import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const AdminUserData = ({ isEdit }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {isEdit ? "Edit User" : "User Details"}
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Back
          </button>
        </div>
        
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-md text-blue-700">
          <p className="font-semibold">User ID:</p>
          <p className="font-mono text-sm">{id}</p>
        </div>

        <p className="mt-6 text-gray-600">
          Bhai, yahan par user ki details edit karne ka form aayega. Abhi ke liye app chal chuka hai! 🚀
        </p>
      </div>
    </div>
  );
};

export default AdminUserData;