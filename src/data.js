import {
  CalendarHeart,
  Cake,
  GlassWater,
  Heart,
  Landmark,
  Leaf,
  MapPin,
  Moon,
  PartyPopper,
  Phone,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import { images } from "./assets/images";

export const phoneDisplay = "+91 90968 83303";
export const phoneNumber = "919096883303";
export const address = "6th Floor, Indu Dreams, Rajarampuri 3rd Lane, Kolhapur - 416003";
export const instagramUrl = "https://www.instagram.com/terraspicee/";
export const googleReviewUrl =
  "https://www.google.com/search?q=Terra%20Spice%20Rajarampuri%20Kolhapur%20Google%20review";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Terra%20Spice%206th%20Floor%20Indu%20Dreams%20Rajarampuri%203rd%20Lane%20Kolhapur%20416003";
export const mapsEmbedUrl =
  "https://www.google.com/maps?q=6th%20Floor%2C%20Indu%20Dreams%2C%20Rajarampuri%203rd%20Lane%2C%20Kolhapur%20416003&output=embed";

export const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Menu", "menu"],
  ["Experiences", "experiences"],
  ["Gallery", "gallery"],
  ["Reviews", "events"],
  ["Contact", "contact"],
];

export const experiences = [
  {
    title: "Rooftop Dining",
    description: "Unhurried dinners under open skies with warm service and a composed city view.",
    image: images.experienceRooftop,
    Icon: Moon,
  },
  {
    title: "Family Gatherings",
    description: "Comfortable tables, generous vegetarian plates, and a calm setting for every age.",
    image: images.experienceFamily,
    Icon: Users,
  },
  {
    title: "Birthday Celebrations",
    description: "Elegant setups for intimate birthdays, surprises, and milestone evenings.",
    image: images.experienceBirthday,
    Icon: Cake,
  },
  {
    title: "Date Nights",
    description: "Quiet corners, refined mocktails, and a gentle rooftop mood after sunset.",
    image: images.experienceDate,
    Icon: Heart,
  },
  {
    title: "Private Events",
    description: "Premium casual hosting for small parties, family dinners, and corporate groups.",
    image: images.experiencePrivate,
    Icon: CalendarHeart,
  },
];

export const menuCategories = [
  { title: "Indian", dish: "Paneer Tikka", image: images.menuIndian, Icon: Leaf },
  { title: "Chinese", dish: "Veg Sizzler", image: images.menuChinese, Icon: Utensils },
  { title: "Continental", dish: "Herb Grilled Platters", image: images.menuContinental, Icon: Landmark },
  { title: "Starters", dish: "Crispy Corn & Tandoori Bites", image: images.menuStarters, Icon: Star },
  { title: "Desserts", dish: "Signature Desserts", image: images.menuDesserts, Icon: PartyPopper },
  { title: "Beverages", dish: "Mocktails", image: images.menuBeverages, Icon: GlassWater },
];

export const gallery = [
  { title: "Night ambience", image: images.galleryNight, className: "md:row-span-2" },
  { title: "Rooftop seating", image: images.galleryRooftop },
  { title: "Pure veg plates", image: images.galleryFood },
  { title: "Interior dining", image: images.galleryInterior, className: "md:col-span-2" },
  { title: "Celebrations", image: images.galleryCelebration },
  { title: "Customer moments", image: images.galleryCustomer },
];

export const reviews = [
  {
    source: "Google",
    name: "Aarohi Kulkarni",
    text: "A calm rooftop place with polished service. The vegetarian menu feels thoughtful and the ambience is ideal for family dinners.",
  },
  {
    source: "Zomato",
    name: "Rohan Patil",
    text: "Loved the Paneer Tikka, mocktails, and evening view. It feels premium without being stiff.",
  },
  {
    source: "Google",
    name: "Meera Desai",
    text: "We planned a birthday dinner here. The team handled the setup beautifully and the food was excellent.",
  },
];

export const contactCards = [
  { label: "Address", value: address, Icon: MapPin },
  { label: "Timings", value: "11:00 AM - 11:00 PM, Every Day", Icon: CalendarHeart },
  { label: "Reservations", value: phoneDisplay, Icon: Phone },
];
