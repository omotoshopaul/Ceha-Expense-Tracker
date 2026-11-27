import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
      <p className="text-sm font-medium text-[#8f8f8f]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#f5f5f5]">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-sm text-[#8f8f8f]">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#f5f5f5] px-6 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white whitespace-nowrap"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
