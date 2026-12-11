import { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, ClipboardList, Plus, Search, Wallet } from "lucide-react";
import { apiRequest, getSession } from "../../api";
import {
  DashboardLayout,
  DashboardNotice,
  StatCard,
  StatusPill
} from "../../components/DashboardLayout";
import { services } from "../../data/siteData";

function CustomerDashboard() {
  const session = getSession();
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({
    serviceName: "",
    address: "",
    bookingDate: "",
    amount: ""
  });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  const visibleBookings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return bookings.filter((booking) =>
      !query ||
      booking.serviceName.toLowerCase().includes(query) ||
      booking.status.toLowerCase().includes(query)
    );
  }, [bookings, search]);

  const completed = bookings.filter((booking) => booking.status === "completed").length;
  const active = bookings.filter((booking) =>
    ["accepted", "in-progress"].includes(booking.status)
  ).length;

  function updateForm(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function createBooking(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      await apiRequest("/bookings", {
        method: "POST",
        token: session.token,
        body: {
          serviceName: form.serviceName,
          address: form.address,
          bookingDate: new Date(form.bookingDate).toISOString(),
          amount: Number(form.amount)
        }
      });
      setForm({ serviceName: "", address: "", bookingDate: "", amount: "" });
      setNotice("Your booking request was created.");
      await loadBookings();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function cancelBooking(bookingId) {
    setError("");
    setNotice("");
    setBusyBooking(bookingId);

    try {
      await apiRequest(`/bookings/${bookingId}/status`, {
        method: "PATCH",
        token: session.token,
        body: { status: "cancelled" }
      });
      setNotice("Booking cancelled.");
      await loadBookings();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyBooking("");
    }
  }

  return (
    <DashboardLayout
      session={session}
      title="Your service dashboard"
      description="Request local help and keep track of every booking in one place."
    >
      <div className="dashboard-stats">
        <StatCard icon={ClipboardList} label="All bookings" value={bookings.length} />
        <StatCard icon={CalendarDays} label="In progress" value={active} />
        <StatCard icon={CheckCircle2} label="Completed" value={completed} />
        <StatCard icon={Wallet} label="Total spent" value={`₹${bookings
          .filter((booking) => booking.status === "completed")
          .reduce((sum, booking) => sum + booking.amount, 0)
          .toLocaleString("en-IN")}`} />
      </div>

      <DashboardNotice>{error}</DashboardNotice>
      <DashboardNotice kind="success">{notice}</DashboardNotice>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Book a service</h2>
              <p>Choose the work and preferred appointment time.</p>
            </div>
            <Plus size={20} color="var(--green)" />
          </div>
          <form className="dashboard-form" onSubmit={createBooking}>
            <label>
              Service
              <select
                name="serviceName"
                value={form.serviceName}
                onChange={updateForm}
                required
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.name}>{service.name}</option>
                ))}
              </select>
            </label>
            <label>
              Service address
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={updateForm}
                placeholder="Street, area, city"
                maxLength={500}
                required
              />
            </label>
            <label>
              Preferred date and time
              <input
                type="datetime-local"
                name="bookingDate"
                value={form.bookingDate}
                onChange={updateForm}
                min={new Date().toISOString().slice(0, 16)}
                required
              />
            </label>
            <label>
              Estimated budget (₹)
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={updateForm}
                min="0"
                step="1"
                placeholder="e.g. 1200"
                required
              />
            </label>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "Submitting..." : "Request a worker"}
            </button>
          </form>
        </section>

        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Your bookings</h2>
              <p>Review status, appointment details, and assigned worker.</p>
            </div>
          </div>
          <div className="dashboard-toolbar">
            <input
              className="dashboard-search"
              type="search"
              placeholder="Search service or status"
              aria-label="Search bookings"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <Search size={18} color="var(--muted)" />
          </div>

          {loading ? (
            <p className="dashboard-loading">Loading your bookings...</p>
          ) : visibleBookings.length === 0 ? (
            <p className="dashboard-empty">No bookings found. Create your first request.</p>
          ) : (
            <div className="booking-list">
              {visibleBookings.map((booking) => (
                <article className="booking-card" key={booking._id}>
                  <div className="booking-card-top">
                    <div>
                      <h3>{booking.serviceName}</h3>
                      <p>
                        {booking.worker?.name
                          ? `Worker: ${booking.worker.name}`
                          : "Waiting for a worker to accept"}
                      </p>
                    </div>
                    <StatusPill status={booking.status} />
                  </div>
                  <div className="booking-card-meta">
                    <span><CalendarDays size={15} />{new Date(booking.bookingDate).toLocaleString()}</span>
                    {booking.address && <span>{booking.address}</span>}
                    <span><Wallet size={15} />₹{Number(booking.amount).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="booking-card-footer">
                    <span>Payment: {booking.paymentStatus}</span>
                    {booking.status === "pending" && (
                      <button
                        className="button button-quiet"
                        type="button"
                        disabled={busyBooking === booking._id}
                        onClick={() => cancelBooking(booking._id)}
                      >
                        {busyBooking === booking._id ? "Cancelling..." : "Cancel"}
                      </button>
                    )}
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

export default CustomerDashboard;
