
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ allowedRoles }) => {
    const loggedIn = useSelector((state) => state.auth.isLoggedIn);
    const user = useSelector((state) => state.auth.user);

    if (!loggedIn || !user) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user.role)) {
        const dashboardRoutes = {
            admin: "/admin",
            employer: "/employer",
            jobseeker: "/job-seeker"
        };

        return <Navigate to={dashboardRoutes[user.role] || "/"} replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
