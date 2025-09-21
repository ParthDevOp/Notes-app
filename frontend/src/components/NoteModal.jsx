import React, { useEffect, useState } from "react";
import axios from "axios";

const NoteModal = ({ isOpen, onClose, note, onSave }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(note ? note.title : "");
    setDescription(note ? note.description : "");
    setError("");
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No authentication token found. Please log in");
        return;
      }

      const payload = { title, description };
      const config = { headers: { Authorization: `Bearer ${token}` } };
      if (note) {
        const { data } = await axios.put(
          `/api/notes/${note._id}`,
          payload,
          config
        );
        onSave(data);
      } else {
        const { data } = await axios.post("/api/notes", payload, config);
        onSave(data);
      }
      setTitle("");
      setDescription("");
      setError("");
      onClose();
    } catch (err) {
      console.log("Note save error");
      setError("Failed to save error");
    }
  };
if (!isOpen) return null;
return (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fadeIn">
    <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-heading font-bold text-white mb-6">
        {note ? "Edit Note" : "Create Note"}
      </h2>

      {error && (
        <p className="text-red-500 mb-4 text-center font-medium animate-shake">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note Title"
            className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            required
          />
        </div>
        <div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Note Description"
            rows={4}
            className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            required
          />
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-5 py-3 rounded-xl shadow-lg hover:from-blue-700 hover:to-indigo-600 transition-all font-medium text-lg"
          >
            {note ? "Update" : "Create"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-600 text-white px-5 py-3 rounded-xl shadow-md hover:bg-gray-700 transition-all font-medium"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
);

};

export default NoteModal;
