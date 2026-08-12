import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSites } from "../services/siteService";
import SiteCard from "../components/SiteCard";
import type { Site } from "../types/Site";

function Sites() {
  const [allSites, setAllSites] = useState<Site[]>([]);

  // Load all sites through the site service
  const loadSites = () => {
    const currentSites = getSites();
    setAllSites(currentSites);
  };

  useEffect(() => {
    loadSites();
  }, []);

  // Remove a site from the screen immediately after deletion
  const handleSiteDeleted = (siteId: number | string) => {
    setAllSites((currentSites) =>
      currentSites.filter(
        (site) =>
          String(site.id) !== String(siteId)
      )
    );
  };

  return (
    <div>

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Construction Sites
          </h1>

          <p className="mt-2 text-gray-500">
            Manage all your construction projects in one place.
          </p>
        </div>

        {/* Add New Site */}
        <Link
          to="/sites/add"
          className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800"
        >
          + Add New Site
        </Link>

      </div>

      {/* Sites */}
      {allSites.length === 0 ? (

        <div className="bg-white p-8 rounded-xl shadow text-center">

          <p className="text-gray-500">
            No construction sites found.
          </p>

          <Link
            to="/sites/add"
            className="inline-block mt-4 bg-black text-white px-5 py-3 rounded-lg font-semibold"
          >
            Add Your First Site
          </Link>

        </div>

      ) : (

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {allSites.map((site) => (
            <SiteCard
              key={site.id}
              site={site}
              onDelete={handleSiteDeleted}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default Sites;