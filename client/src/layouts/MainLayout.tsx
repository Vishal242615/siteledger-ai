import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

type MainLayoutProps = {
  children: React.ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div>
      <Navbar />

      <Sidebar />

      <main>{children}</main>
    </div>
  );
}

export default MainLayout;