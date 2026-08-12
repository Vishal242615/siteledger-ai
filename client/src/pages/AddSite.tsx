import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sites } from "../services/siteService";

function AddSite() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Active");

  const handleSave = () => {
    if (!name.trim() || !location.trim()) {
      alert("Please enter site name and location.");
      return;
    }

    // Get existing sites from localStorage
    const savedSites = JSON.parse(
      localStorage.getItem("sites") || "[]"
    );

    // Combine default sites and saved sites
    const allSites = [...sites, ...savedSites];

    // Generate a new unique ID
    const newId =
      allSites.length > 0
        ? Math.max(...allSites.map((site: any) => Number(site.id))) + 1
        : 1;

    const newSite = {
      id: newId,
      name: name.trim(),
      location: location.trim(),
      status,
    };

    // Save only the newly created site
    savedSites.push(newSite);

    localStorage.setItem(
      "sites",
      JSON.stringify(savedSites)
    );

    alert("Site added successfully!");

    // Go back to Sites page
    navigate("/sites");
  };

  return (
    <div className="max-w-3xl mx-auto">

      {/* Header */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-900">
          Add New Site
        </h1>

        <p className="text-gray-500 mt-2">
          Add a new construction project.
        </p>

      </div>

      {/* Form */}
      <div className="bg-white p-8 rounded-xl shadow space-y-6">

        {/* Site Name */}
        <div>
          <label className="block font-semibold mb-2">
            Site Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Example: Apartment Project"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block font-semibold mb-2">
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Example: Chennai"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block font-semibold mb-2">
            Status
          </label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">

          <button
            onClick={() => navigate("/sites")}
            className="flex-1 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
          >
            Save Site
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddSite;