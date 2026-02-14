import { useAuth } from "../context/AuthContext.jsx";
import Button from "../components/Button.jsx";

const AdminLayout = ({ children }) => {
  const { logoutUser } = useAuth();

  return (
    <div className="relative min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-xs uppercase tracking-wider text-slate-600">
              Prime Realty CMS
            </p>
          </div>
          <Button variant="secondary" onClick={logoutUser}>
            Logout
          </Button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default AdminLayout;
