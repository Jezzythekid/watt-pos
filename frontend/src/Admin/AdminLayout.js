import { NavLink, Outlet } from "react-router-dom";

/* default layout for admin pages 
 * displays a navbar above, that navigates to different (admin) pages 
 */
const AdminLayout = () => {
    return (
        <div>
            <NavLink to="/admin/users">Users</NavLink>
            <NavLink to="/admin/purchases">Purchases</NavLink>
            <Outlet />
        </div>
    );
};

export default AdminLayout