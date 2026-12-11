
import {
  Zap,
  Droplets,
  Hammer,
  Paintbrush,
  Snowflake,
  Sparkles,
  Wrench,
} from "lucide-react";

// Homepage service categories.
// Each object contains the information for one service card.
export const services = [
  {
    id: 1,
    name: "Electrician",
    description: "Wiring, fans & repairs",
    icon: Zap,
    color: "#FFF1D9",
  },
  {
    id: 2,
    name: "Plumber",
    description: "Pipes, taps & drainage",
    icon: Droplets,
    color: "#E2F1FF",
  },
  {
    id: 3,
    name: "Carpenter",
    description: "Furniture & woodwork",
    icon: Hammer,
    color: "#FCE8DD",
  },
  {
    id: 4,
    name: "Painter",
    description: "Home & wall painting",
    icon: Paintbrush,
    color: "#F2E8FF",
  },
  {
    id: 5,
    name: "AC Technician",
    description: "AC service & installation",
    icon: Snowflake,
    color: "#E1F6F4",
  },
  {
    id: 6,
    name: "Cleaning",
    description: "Home & office cleaning",
    icon: Sparkles,
    color: "#FCE7F0",
  },
  {
    id: 7,
    name: "Appliance Repair",
    description: "Appliance maintenance",
    icon: Wrench,
    color: "#E9EDFF",
  },
];

// Sample worker data for the homepage.
// These are fictional demonstration profiles, not real workers.
export const workers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    profession: "Electrician",
    location: "Bengaluru",
    experience: "8 years experience",
    rating: "4.9",
    reviews: 124,
    price: 500,
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600",
  },
  {
    id: 2,
    name: "Suresh Patil",
    profession: "Plumber",
    location: "Hubballi",
    experience: "6 years experience",
    rating: "4.8",
    reviews: 98,
    price: 400,
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600",
  },
  {
    id: 3,
    name: "Mahesh Gowda",
    profession: "Carpenter",
    location: "Mysuru",
    experience: "10 years experience",
    rating: "4.9",
    reviews: 156,
    price: 700,
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
  },
];
