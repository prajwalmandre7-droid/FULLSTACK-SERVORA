import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Search,
  Users
} from "lucide-react";
import { apiRequest, getSession } from "../../api";
import {
  DashboardLayout,
  DashboardNotice,
  StatCard,
  StatusPill
} from "../../components/DashboardLayout";

const bookingStatuses = [
  "pending",
  "accepted",
  "in-progress",
  "completed",
  "cancelled"
];

function AdminDashboard() {
  const session = getSession();
  const [overview, setOverview] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [busyBooking, setBusyBooking] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadDashboard = useCallback(async () => {
    const [overviewData, bookingData, userData] = await Promise.all([
      apiRequest("/admin/overview", { token: session.token }),
      apiRequest("/bookings", { token: session.token }),
      apiRequest("/admin/users", { token: session.token })
    ]);
    setOverview(overviewData.overview);
    setBookings(bookingData.bookings);
    setUsers(userData.users);
  }, [session.token]);

  useEffect(() => {
    loadDashboard()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [loadDashboard]);

  const query = search.trim().toLowerCase();
  const visibleUsers = useMemo(() => users.filter((user) => {
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesQuery =
      !query ||
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.phone.includes(query);
    return matchesRole && matchesQuery;
  }), [users, roleFilter, query]);

  const visibleBookings = useMemo(() => bookings.filter((booking) => {
    if (!query) return true;
    return (
      booking.serviceName.toLowerCase().includes(query) ||
      booking.customer?.name?.toLowerCase().includes(query) ||
      booking.worker?.name?.toLowerCase().includes(query) ||
      booking.status.toLowerCase().includes(query)
    );
  }), [bookings, query]);

  async function changeStatus(bookingId, status) {
    setError("");
    setNotice("");
    setBusyBooking(bookingId);

    try {
      await apiRequest(`/bookings/${bookingId}/status`, {
        method: "PATCH",
        token: session.token,
        body: { status }
      });
      setNotice("Booking status updated.");
      await loadDashboard();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyBooking("");
    }
  }

  const money = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount || 0);

  return (
    <DashboardLayout
      session={session}
      title="Platform overview"
      description="Monitor service activity, manage booking states, and search customer and worker accounts."
    >
      <div className="dashboard-stats admin-stats">
        <StatCard icon={Users} label="Registered accounts" value={overview?.totalUsers ?? "—"} detail={`${overview?.customers ?? 0} customers · ${overview?.workers ?? 0} workers`} />
        <StatCard icon={BriefcaseBusiness} label="All bookings" value={overview?.totalBookings ?? "—"} detail={`${overview?.pendingBookings ?? 0} awaiting a worker`} />
        <StatCard icon={Activity} label="Active jobs" value={overview?.activeBookings ?? "—"} detail={`${overview?.completedBookings ?? 0} completed`} />
        <StatCard icon={CircleDollarSign} label="Completed value" value={money(overview?.completedRevenue)} detail="Based on completed bookings" />
      </div>

      <DashboardNotice>{error}</DashboardNotice>
      <DashboardNotice kind="success">{notice}</DashboardNotice>

      <div className="dashboard-toolbar">
        <input
          className="dashboard-search"
          type="search"
          placeholder="Search users, services, or statuses"
          aria-label="Search users and bookings"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Search size={18} color="var(--muted)" />
      </div>

      {loading ? (
        <p className="dashboard-loading">Loading platform data...</p>
      ) : (
        <div className="admin-grid">
          <section className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h2>Booking operations</h2>
                <p>Search every request and update a booking’s status.</p>
              </div>
            </div>
            {visibleBookings.length === 0 ? (
              <p className="dashboard-empty">No bookings match this search.</p>
            ) : visibleBookings.map((booking) => (
              <article className="admin-booking-row" key={booking._id}>
                <div>
                  <strong>{booking.serviceName}</strong>
                  <span>{booking.customer?.name || "Customer"} · {new Date(booking.bookingDate).toLocaleDateString()}</span>
                </div>
                <div>
                  <strong>{booking.worker?.name || "Unassigned"}</strong>
                  <span>{money(booking.amount)}</span>
                </div>
                <StatusPill status={booking.status} />
                <select
                  className="admin-filter"
                  aria-label={`Update status for ${booking.serviceName}`}
                  value={booking.status}
                  disabled={busyBooking === booking._id}
                  onChange={(event) => changeStatus(booking._id, event.target.value)}
                >
                  {bookingStatuses.map((status) => (
                    <option key={status} value={status}>{status.replace("-", " ")}</option>
                  ))}
                </select>
              </article>
            ))}
          </section>

          <section className="dashboard-panel">
            <div className="dashboard-panel-heading">
              <div>
                <h2>Accounts</h2>
                <p>Customer, worker, and admin accounts registered on the platform.</p>
              </div>
              <select
                className="admin-filter"
                aria-label="Filter users by role"
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
              >
                <option value="all">All roles</option>
                <option value="customer">Customers</option>
                <option value="worker">Workers</option>
                <option value="admin">Admins</option>
              </select>
            </div>
            <div className="admin-users">
              {visibleUsers.length === 0 ? (
                <p className="dashboard-empty">No accounts match this search.</p>
              ) : visibleUsers.map((user) => (
                <div className="admin-user-row" key={user._id}>
                  <div className="dashboard-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <div className="admin-user-copy">
                    <strong>{user.name}</strong>
                    <span>{user.email} · {user.phone}</span>
                  </div>
                  <StatusPill status={user.role} />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
}

export default AdminDashboard;
