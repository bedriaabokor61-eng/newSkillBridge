import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const GuestRoute = () => {
  const { isLoggedIn, user, isInitialized } = useSelector(
    (state) => state.auth
  );

  const userRole = typeof user === "string" ? user : user?.role;

  const actualRole =
    userRole === "jobseeker" ? "job-seeker" : userRole;

  if (!isInitialized) {
    return <div>Loading...</div>;
  }

  if (isLoggedIn) {
    const dashboardRoutes = {
      admin: "/admin",
      employer: "/employer",
      "job-seeker": "/job-seeker",
    };

    return <Navigate to={dashboardRoutes[actualRole] || "/"} replace />;
  }

  return <Outlet />;
};

export default GuestRoute;