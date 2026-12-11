const Booking = require("../models/Booking");
const User = require("../models/User");

const getOverview = async (req, res) => {
  try {
    const [
      totalUsers,
      customers,
      workers,
      admins,
      totalBookings,
      pendingBookings,
      activeBookings,
      completedBookings,
      revenueResult
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "customer" }),
      User.countDocuments({ role: "worker" }),
      User.countDocuments({ role: "admin" }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: { $in: ["accepted", "in-progress"] } }),
      Booking.countDocuments({ status: "completed" }),
      Booking.aggregate([
        { $match: { status: "completed" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
      ])
    ]);

    return res.status(200).json({
      success: true,
      overview: {
        totalUsers,
        customers,
        workers,
        admins,
        totalBookings,
        pendingBookings,
        activeBookings,
        completedBookings,
        completedRevenue: revenueResult[0]?.total || 0
      }
    });
  } catch (error) {
    console.error("Admin Overview Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load the admin overview."
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const filter = {};

    if (["customer", "worker", "admin"].includes(req.query.role)) {
      filter.role = req.query.role;
    }

    if (typeof req.query.search === "string" && req.query.search.trim()) {
      const escapedSearch = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
        { phone: { $regex: escapedSearch, $options: "i" } }
      ];
    }

    const users = await User.find(filter)
      .select("name email phone role createdAt")
      .sort({ createdAt: -1 })
      .limit(200);

    return res.status(200).json({ success: true, users });
  } catch (error) {
    console.error("Admin Users Error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load users."
    });
  }
};

module.exports = { getOverview, getUsers };
