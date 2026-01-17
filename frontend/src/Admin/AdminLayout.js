import { NavLink, Outlet } from "react-router-dom";
import "../Admin.css"

/* default layout for admin pages 
 * displays a navbar above, that navigates to different (admin) pages 
 */
const AdminLayout = () => {
    return (
        <>
        <div class="navbar">
            <ul>
            <li><NavLink to="/admin/users">Users</NavLink></li>
            <li><NavLink to="/admin/products">Products</NavLink></li>
            <li><NavLink to="/admin/categories">Categories</NavLink></li>
            <li><NavLink to="/admin/purchases">Purchases</NavLink></li>
            <li><NavLink to="/admin/periods">Periods</NavLink></li>
            <li><NavLink to="/admin/collection_rounds">Overview</NavLink></li>
            <li><NavLink to="/dashboard">Back to Dashboard</NavLink></li>
            </ul>
        </div>
        
        <Outlet />
        </>
    );
};

export default AdminLayout