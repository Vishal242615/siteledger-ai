import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Sites from "../pages/Sites";
import SiteDetail from "../pages/SiteDetail";
import AddExpense from "../pages/AddExpense";
import EditExpense from "../pages/EditExpense";
import AddSite from "../pages/AddSite";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/sites" element={<Sites />} />
        <Route path="/sites/add" element={<AddSite />} />
        <Route path="/sites/:id" element={<SiteDetail />} />
        <Route path="/sites/:id/add-expense" element={<AddExpense />} />
        <Route path="/sites/:id/edit-expense/:expenseId" element={<EditExpense />}
        
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;