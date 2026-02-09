import { Link } from 'react-router';
import { useAuthStore } from '../stores/user.store';

export default function Header() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  return (
    <header className="w-full flex justify-between items-center py-4 px-24">
      <div>
        <Link to="/" className="text-blue-700 text-xl font-bold">
          Healthcare System
        </Link>
      </div>
      {isAuthenticated ? (
        <div className="flex items-center gap-2">
          <p>สวัสดี,</p>
          <p className="bg-blue-200 text-blue-900 px-1.5 py-0.5 text-sm">
            Role
          </p>
          <button
            onClick={clearAuth}
            className="bg-red-500 px-4 py-2 hover:cursor-pointer rounded-md text-white"
          >
            ออกจากระบบ
          </button>
        </div>
      ) : (
        <nav className="flex gap-6">
          <Link to="/auth/login" className="text-gray-800 px-2 py-2">
            เข้าสู่ระบบ
          </Link>
          <Link
            to="/auth/register"
            className="text-white bg-blue-500 px-4 py-2 rounded-md"
          >
            สมัครสมาชิก
          </Link>
        </nav>
      )}
    </header>
  );
}
