
const User = require("../models/User");

// =====================================
// GET LOGGED-IN CUSTOMER PROFILE
// =====================================

const getMyProfile = async (req, res) => {

  try {

    // Get authenticated user ID from JWT
    const userId = req.user.id;

    // Find customer in MongoDB
    const customer = await User.findById(userId);

    // Check whether customer exists
    if (!customer) {

      return res.status(404).json({
        success: false,
        message: "Customer not found."
      });

    }

    // Only customers can access this endpoint
    if (customer.role !== "customer") {

      return res.status(403).json({
        success: false,
        message: "Customer access only."
      });

    }

    // Return customer information
    res.status(200).json({

      success: true,

      message: "Customer profile fetched successfully!",

      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        role: customer.role,
        createdAt: customer.createdAt
      }

    });

  } catch (error) {

    console.error("Customer Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch customer profile."
    });

  }

};

module.exports = {
  getMyProfile
};
