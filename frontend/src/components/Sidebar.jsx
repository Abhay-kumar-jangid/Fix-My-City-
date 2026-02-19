import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ user }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (user?.role === 'admin') {
    return (
      <aside className="w-64 bg-gray-50 min-h-screen p-4">
        <nav className="space-y-2">
          <Link
            to="/admin/dashboard"
            className={`block px-4 py-2 rounded-md ${
              isActive('/admin/dashboard')
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Issues
          </Link>
        </nav>
      </aside>
    );
  }

  return (
    <aside className="w-64 bg-gray-50 min-h-screen p-4">
      <nav className="space-y-2">
        <Link
          to="/dashboard/report"
          className={`block px-4 py-2 rounded-md ${
            isActive('/dashboard/report') || isActive('/dashboard')
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          Report Issue
        </Link>
        <Link
          to="/dashboard/my-issues"
          className={`block px-4 py-2 rounded-md ${
            isActive('/dashboard/my-issues')
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          My Issues
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;

