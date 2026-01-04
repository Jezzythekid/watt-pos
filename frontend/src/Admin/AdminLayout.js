import { NavLink, Outlet } from "react-router-dom";
import "../Admin.css"

/* default layout for admin pages 
 * displays a navbar above, that navigates to different (admin) pages 
 */
const AdminLayout = () => {
    return (
        <div>
            <div class="navbar">
                <NavLink to="/admin/users">Users</NavLink>
                <NavLink to="/admin/purchases">Purchases</NavLink>
                <NavLink to="/admin/products">Products</NavLink>
                <NavLink to="/admin/collection_rounds">Collection Rounds</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
            </div>
            
            <Outlet />
        </div>
    );
};

export default AdminLayout