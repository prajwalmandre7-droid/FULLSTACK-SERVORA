import { useCallback, useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, MapPin, Search } from "lucide-react";
import { apiRequest, getSession } from "../../api";
import {
  DashboardLayout,
  DashboardNotice,
  StatCard,
  StatusPill
} from "../../components/DashboardLayout";

function WorkerDashboard() {
  const session = getSession();
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyBooking, setBusyBooking] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadBookings = useCallback(async () => {
    const data = await apiRequest("/bookings", { token: session.token });
    setBookings(data.bookings);
  }, [session.token]);

  useEffect(() => {
    loadBookings()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [loadBookings]);

  const assignedBookings = bookings.filter(
    (booking) => booking.worker?._id === session.user.id
  );
  const openBookings = bookings.filter(
    (booking) => booking.status === "pending" && !booking.worker
  );
  const visibleOpenBookings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return openBookings.filter((booking) =>
      !query ||
      booking.serviceName.toLowerCase().includes(query) ||
      booking.customer?.name?.toLowerCase().includes(query)
    );
  }, [openBookings, search]);
  const completed = assignedBookings.filter(
    (booking) => booking.status === "completed"
  ).length;
  const active = assignedBookings.filter(
    (booking) => ["accepted", "in-progress"].includes(booking.status)
  ).length;

  async function updateBooking(bookingId, action, status) {
    setError("");
    setNotice("");
    setBusyBooking(bookingId);

    try {
      const path = action === "accept"
        ? `/bookings/${bookingId}/accept`
        : `/bookings/${bookingId}/status`;
      await apiRequest(path, {
        method: "PATCH",
        token: session.token,
        ...(status ? { body: { status } } : {})
      });
      setNotice(action === "accept" ? "Job accepted." : "Job status updated.");
      await loadBookings();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyBooking("");
    }
  }

  function nextAction(booking) {
    if (booking.status === "accepted") {
      return { label: "Start job", status: "in-progress" };
    }
    if (booking.status === "in-progress") {
      return { label: "Mark complete", status: "completed" };
    }
    return null;
  }

  return (
    <DashboardLayout
      session={session}
      title="Worker workspace"
      description="Discover open requests, accept work, and keep customers updated."
    >
      <div className="dashboard-stats">
        <StatCard icon={BriefcaseBusiness} label="Open jobs" value={openBookings.length} />
        <StatCard icon={Clock3} label="Your active jobs" value={active} />
        <StatCard icon={CheckCircle2} label="Completed jobs" value={completed} />
        <StatCard icon={CalendarDays} label="Your assigned jobs" value={assignedBookings.length} />
      </div>

      <DashboardNotice>{error}</DashboardNotice>
      <DashboardNotice kind="success">{notice}</DashboardNotice>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Jobs assigned to you</h2>
              <p>Move accepted jobs through to completion.</p>
            </div>
          </div>
          {loading ? (
            <p className="dashboard-loading">Loading your jobs...</p>
          ) : assignedBookings.length === 0 ? (
            <p className="dashboard-empty">You have no assigned jobs yet.</p>
          ) : (
            <div className="booking-list">
              {assignedBookings.map((booking) => {
                const action = nextAction(booking);
                return (
                  <article className="booking-card" key={booking._id}>
                    <div className="booking-card-top">
                      <div>
                        <h3>{booking.serviceName}</h3>
                        <p>Customer: {booking.customer?.name || "Servora customer"}</p>
                      </div>
                      <StatusPill status={booking.status} />
                    </div>
                    <div className="booking-card-meta">
                      <span><CalendarDays size={15} />{new Date(booking.bookingDate).toLocaleString()}</span>
                      <span><MapPin size={15} />{booking.address || "Address not provided"}</span>
                      <span>{booking.customer?.phone || "Contact details unavailable"}</span>
                    </div>
                    <div className="booking-card-footer">
                      <strong>₹{Number(booking.amount).toLocaleString("en-IN")}</strong>
                      {action && (
                        <button
                          className="button button-primary"
                          type="button"
                          disabled={busyBooking === booking._id}
                          onClick={() => updateBooking(booking._id, "status", action.status)}
                        >
                          {busyBooking === booking._id ? "Saving..." : action.label}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Available jobs</h2>
              <p>New customer requests that have not been claimed.</p>
            </div>
          </div>
          <div className="dashboard-toolbar">
            <input
              className="dashboard-search"
              type="search"
              placeholder="Search service or customer"
              aria-label="Search available jobs"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <Search size={18} color="var(--muted)" />
          </div>
          {loading ? (
            <p className="dashboard-loading">Loading open jobs...</p>
          ) : visibleOpenBookings.length === 0 ? (
            <p className="dashboard-empty">No matching jobs are available right now.</p>
          ) : (
            <div className="booking-list">
              {visibleOpenBookings.map((booking) => (
                <article className="booking-card" key={booking._id}>
                  <div className="booking-card-top">
                    <div>
                      <h3>{booking.serviceName}</h3>
                      <p>Customer: {booking.customer?.name || "Servora customer"}</p>
                    </div>
                    <StatusPill status={booking.status} />
                  </div>
                  <div className="booking-card-meta">
                    <span><CalendarDays size={15} />{new Date(booking.bookingDate).toLocaleString()}</span>
                    <span><MapPin size={15} />{booking.customer?.phone || "Contact in customer profile"}</span>
                  </div>
                  <div className="booking-card-footer">
                    <strong>₹{Number(booking.amount).toLocaleString("en-IN")}</strong>
                    <button
                      className="button button-primary"
                      type="button"
                      disabled={busyBooking === booking._id}
                      onClick={() => updateBooking(booking._id, "accept")}
                    >
                      {busyBooking === booking._id ? "Accepting..." : "Accept job"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}

export default WorkerDashboard;
