/*
 * Dashboard page shows a dashboard where the user can purchase consumables.
 * For now, it just shows a message confirming login.
 * 
 * This page is protected by ProtectedRoute, so only logged-in users can access it.
 */

const Dashboard = () => {
  return (
    <div class="Dashboard">
      <p>You have logged in!</p>
    </div>
  );  
}

export default Dashboard;