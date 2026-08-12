import { Link } from "react-router-dom";
import type { Site } from "../types/Site";

interface SiteCardProps {
  site: Site;
  onDelete?: (siteId: number | string) => void;
}

function SiteCard({
  site,
  onDelete,
}: SiteCardProps) {

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${site.name}"?\n\nAll expenses belonging to this site will also be deleted.`
    );

    if (!confirmDelete) {
      return;
    }

    // Get saved sites
    const savedSites = JSON.parse(
      localStorage.getItem("sites") || "[]"
    );

    // Remove this site from localStorage
    const updatedSites = savedSites.filter(
      (savedSite: any) =>
        String(savedSite.id) !== String(site.id)
    );

    localStorage.setItem(
      "sites",
      JSON.stringify(updatedSites)
    );

    // Get saved expenses
    const savedExpenses = JSON.parse(
      localStorage.getItem("expenses") || "[]"
    );

    // Remove expenses belonging to this site
    const updatedExpenses = savedExpenses.filter(
      (expense: any) =>
        String(expense.siteId) !== String(site.id)
    );

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );

    // Tell Sites.tsx that this site was deleted
    if (onDelete) {
      onDelete(site.id);
    }

    alert("Site deleted successfully!");
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      {/* Site Header */}
      <div className="flex items-start justify-between">

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {site.name}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            📍 {site.location}
          </p>
        </div>

        <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
          {site.status}
        </span>

      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">

        {/* Open Site */}
        <Link
          to={`/sites/${site.id}`}
          className="flex-1 text-center px-5 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800"
        >
          Open Site
        </Link>

        {/* Delete Site */}
        <button
          onClick={handleDelete}
          className="px-5 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default SiteCard;