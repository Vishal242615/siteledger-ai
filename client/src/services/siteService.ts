import type { Site } from "../types/Site";

// Default sites that come with the application
const defaultSites: Site[] = [
  {
    id: 1,
    name: "Apartment Project",
    location: "Chennai",
    status: "Active",
  },
  {
    id: 2,
    name: "School Building",
    location: "Hyderabad",
    status: "Active",
  },
  {
    id: 3,
    name: "Villa Construction",
    location: "Bangalore",
    status: "Completed",
  },
];

// Get all sites
export function getSites(): Site[] {
  const savedSites = JSON.parse(
    localStorage.getItem("sites") || "[]"
  );

  return [
    ...defaultSites,
    ...savedSites,
  ];
}

// Get one site by ID
export function getSiteById(
  id: string | number
): Site | undefined {
  const allSites = getSites();

  return allSites.find(
    (site) =>
      String(site.id) === String(id)
  );
}

// Add a new site
export function addSite(
  name: string,
  location: string,
  status: string
): Site {

  const savedSites = JSON.parse(
    localStorage.getItem("sites") || "[]"
  );

  const allSites = [
    ...defaultSites,
    ...savedSites,
  ];

  // Generate a unique ID
  const newId =
    allSites.length > 0
      ? Math.max(
          ...allSites.map(
            (site) => Number(site.id)
          )
        ) + 1
      : 1;

  const newSite: Site = {
    id: newId,
    name,
    location,
    status,
  };

  savedSites.push(newSite);

  localStorage.setItem(
    "sites",
    JSON.stringify(savedSites)
  );

  return newSite;
}

// Delete a site
export function deleteSite(
  id: string | number
): void {

  const savedSites = JSON.parse(
    localStorage.getItem("sites") || "[]"
  );

  const updatedSites = savedSites.filter(
    (site: Site) =>
      String(site.id) !== String(id)
  );

  localStorage.setItem(
    "sites",
    JSON.stringify(updatedSites)
  );

  // Also delete expenses belonging to this site
  const savedExpenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
  );

  const updatedExpenses = savedExpenses.filter(
    (expense: any) =>
      String(expense.siteId) !== String(id)
  );

  localStorage.setItem(
    "expenses",
    JSON.stringify(updatedExpenses)
  );
}

// Export default sites for compatibility
export const sites = defaultSites;