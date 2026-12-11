
// import CustomerSidebar from
//   "../../components/customer/CustomerSidebar";

// import CustomerNavbar from
//   "../../components/customer/CustomerNavbar";

// import {
//   CalendarCheck,
//   Clock,
//   CheckCircle,
//   IndianRupee
// } from "lucide-react";

// function CustomerDashboard() {

//   // Temporary customer name.
//   // We will replace this with MongoDB data in Part 2.
//   const customerName = "Rahul";

//   // Temporary statistics for dashboard design.
//   const stats = [
//     {
//       title: "Total Bookings",
//       value: 12,
//       icon: CalendarCheck
//     },
//     {
//       title: "Pending Requests",
//       value: 2,
//       icon: Clock
//     },
//     {
//       title: "Completed Services",
//       value: 9,
//       icon: CheckCircle
//     },
//     {
//       title: "Total Spending",
//       value: "₹4,500",
//       icon: IndianRupee
//     }
//   ];

//   return (

//     <div className="customer-dashboard">

//       <CustomerSidebar />

//       <main className="dashboard-main">

//         <CustomerNavbar
//           customerName={customerName}
//         />

//         <section className="dashboard-content">

//           <div className="welcome-section">

//             <h1>
//               Welcome back, {customerName}! 👋
//             </h1>

//             <p>
//               Find services, manage your bookings
//               and connect with trusted professionals.
//             </p>

//           </div>

//           <div className="stats-grid">

//             {stats.map((stat) => {

//               const Icon = stat.icon;

//               return (

//                 <div className="stat-card" key={stat.title}>

//                   <div className="stat-icon">
//                     <Icon size={23} />
//                   </div>

//                   <div>
//                     <p>{stat.title}</p>
//                     <h2>{stat.value}</h2>
//                   </div>

//                 </div>

//               );

//             })}

//           </div>

//           <div className="dashboard-placeholder">

//             <h2>Welcome to Servora Services</h2>

//             <p>
//               Your recent bookings, service requests
//               and worker recommendations will appear here.
//             </p>

//           </div>

//         </section>

//       </main>

//     </div>

//   );
// }

// export default CustomerDashboard;
import { useEffect, useState } from "react";

import CustomerSidebar from "../../components/customer/CustomerSidebar";
import CustomerNavbar from "../../components/customer/CustomerNavbar";

function CustomerDashboard() {

  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("servoraUser") || "null"
    );

    if (storedUser) {
      setCustomerName(storedUser.name);
    }
  }, []);

  return (
    <div className="customer-dashboard">

      <CustomerSidebar />

      <div className="customer-main">

        <CustomerNavbar customerName={customerName} />

        <h2>
          Welcome back, {customerName || "Customer"}!
        </h2>

        {/* Keep your existing dashboard content here */}

      </div>

    </div>
  );
}

export default CustomerDashboard;