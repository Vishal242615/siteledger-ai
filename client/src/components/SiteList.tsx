import SiteCard from "./SiteCard";

function SiteList() {
  return (
    <div>
      <SiteCard siteName="Apartment Project" totalExpense={125000} />

      <SiteCard siteName="School Building" totalExpense={98000} />

      <SiteCard siteName="Road Construction" totalExpense={275000} />
    </div>
  );
}

export default SiteList;