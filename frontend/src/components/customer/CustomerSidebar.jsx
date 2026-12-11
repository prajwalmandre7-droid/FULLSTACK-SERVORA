
import {
  LayoutDashboard,
  User,
  ClipboardList,
  CalendarCheck,
  Users,
  Wallet,
  Bell,
  Settings,
  LogOut
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Profile", icon: User },
  { name: "My Requests", icon: ClipboardList },
  { name: "My Bookings", icon: CalendarCheck },
  { name: "Find Workers", icon: Users },
  { name: "Payments", icon: Wallet },
  { name: "Notifications", icon: Bell },
  { name: "Settings", icon: Settings }
];

function CustomerSidebar() {
  return (
    <aside className="customer-sidebar">

      <div className="sidebar-logo">
        SERVORA
      </div>

      <p className="sidebar-heading">
        CUSTOMER MENU
      </p>

      <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              className={`sidebar-item ${
                item.name === "Overview" ? "active" : ""
              }`}
              key={item.name}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}

      </nav>

      <div className="sidebar-bottom">
        <button className="sidebar-item">
          <LogOut size={19} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default CustomerSidebar;
