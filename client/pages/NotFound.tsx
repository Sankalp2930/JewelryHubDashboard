import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gem-bg">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-gem-ink">404</h1>
        <p className="mb-4 text-xl text-gem-muted">Page not found</p>
        <Link to="/" className="text-gem-accent underline hover:text-gem-accent/80">
          Return to overview
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
