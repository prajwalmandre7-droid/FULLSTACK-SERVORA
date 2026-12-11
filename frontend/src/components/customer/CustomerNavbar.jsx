
import { Bell, UserRound, Menu } from "lucide-react";

function CustomerNavbar({ customerName }) {

  return (
    <header className="customer-navbar">

      <div className="navbar-left">
        <button className="mobile-menu">
          <Menu size={22} />
        </button>

        <div>
          <h2>Customer Dashboard</h2>
          <p>Manage your services easily</p>
        </div>
      </div>

      <div className="navbar-right">

        <button className="notification-button">
          <Bell size={21} />
        </button>

        <div className="navbar-profile">
          <div className="profile-avatar">
            <UserRound size={21} />
          </div>

          <span>{customerName || "Customer"}</span>
        </div>

      </div>

    </header>
  );
}

export default CustomerNavbar;
