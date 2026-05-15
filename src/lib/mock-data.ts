// ============================================================
// MOCK DATA FOR BEAUTY SALON PLATFORM
// ============================================================

export const salonInfo = {
  name: "Luxe Beauty",
  tagline: "Where Elegance Meets Expertise",
  description: "Premium beauty salon offering world-class hair, skin, and spa treatments with a touch of luxury.",
  phone: "+880 1700-000000",
  email: "hello@luxebeauty.com",
  socials: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },
};

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const serviceCategories: ServiceCategory[] = [
  { id: "hair-care", name: "Hair Care", icon: "✂️", description: "Expert cuts, styling & treatments" },
  { id: "hair-color", name: "Hair Color", icon: "🎨", description: "Balayage, highlights & vibrant colors" },
  { id: "facial", name: "Facial", icon: "🧖‍♀️", description: "Deep cleanse & rejuvenation" },
  { id: "skin", name: "Skin Treatment", icon: "✨", description: "Advanced dermal therapies" },
  { id: "makeup", name: "Makeup", icon: "💄", description: "Bridal, party & editorial looks" },
  { id: "nail", name: "Nail Care", icon: "💅", description: "Manicure, pedicure & nail art" },
  { id: "spa", name: "Spa", icon: "🧘", description: "Full body relaxation therapies" },
  { id: "bridal", name: "Bridal Package", icon: "👰", description: "Complete bridal transformation" },
  { id: "groom", name: "Groom Package", icon: "🤵", description: "Premium grooming for grooms" },
];

export interface Service {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  duration: number; // minutes
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  popular?: boolean;
  branchIds: string[]; // branches that offer this service
  branchPricing?: Record<string, number>; // branch-specific pricing overrides
}

export const services: Service[] = [
  { id: "s1", name: "Precision Haircut", categoryId: "hair-care", price: 1500, duration: 45, rating: 4.9, reviewCount: 234, image: "/images/hair-cut.jpg", description: "Expert precision cut tailored to your face shape", popular: true, branchIds: ["b1", "b2", "b3"] },
  { id: "s2", name: "Keratin Treatment", categoryId: "hair-care", price: 5500, duration: 120, rating: 4.8, reviewCount: 189, image: "/images/keratin.jpg", description: "Smooth, frizz-free hair for up to 3 months", branchIds: ["b1", "b3"], branchPricing: { b3: 5000 } },
  { id: "s3", name: "Hair Spa & Mask", categoryId: "hair-care", price: 2000, duration: 60, rating: 4.7, reviewCount: 156, image: "/images/hair-spa.jpg", description: "Deep conditioning treatment for damaged hair", branchIds: ["b1", "b2", "b3"] },
  { id: "s4", name: "Balayage", categoryId: "hair-color", price: 8000, duration: 180, rating: 4.9, reviewCount: 98, image: "/images/balayage.jpg", description: "Hand-painted highlights for a natural sun-kissed look", popular: true, branchIds: ["b1", "b3"], branchPricing: { b3: 7500 } },
  { id: "s5", name: "Full Color", categoryId: "hair-color", price: 4500, duration: 120, rating: 4.6, reviewCount: 145, image: "/images/full-color.jpg", description: "Complete hair color transformation", branchIds: ["b1", "b2", "b3"] },
  { id: "s6", name: "Gold Facial", categoryId: "facial", price: 3000, duration: 60, rating: 4.8, reviewCount: 210, image: "/images/gold-facial.jpg", description: "24K gold-infused facial for radiant skin", popular: true, branchIds: ["b1", "b2"] },
  { id: "s7", name: "Hydra Facial", categoryId: "facial", price: 4500, duration: 75, rating: 4.9, reviewCount: 178, image: "/images/hydra-facial.jpg", description: "Multi-step treatment for deep hydration", branchIds: ["b1", "b2", "b3"] },
  { id: "s8", name: "Chemical Peel", categoryId: "skin", price: 5000, duration: 45, rating: 4.7, reviewCount: 88, image: "/images/chemical-peel.jpg", description: "Advanced skin resurfacing treatment", branchIds: ["b1", "b2"] },
  { id: "s9", name: "Microdermabrasion", categoryId: "skin", price: 3500, duration: 50, rating: 4.6, reviewCount: 94, image: "/images/micro.jpg", description: "Non-invasive skin exfoliation therapy", branchIds: ["b2"] },
  { id: "s10", name: "Bridal Makeup", categoryId: "makeup", price: 15000, duration: 120, rating: 5.0, reviewCount: 312, image: "/images/bridal-makeup.jpg", description: "Flawless bridal look for your special day", popular: true, branchIds: ["b1", "b2", "b3"], branchPricing: { b3: 13000 } },
  { id: "s11", name: "Party Makeup", categoryId: "makeup", price: 5000, duration: 60, rating: 4.8, reviewCount: 256, image: "/images/party-makeup.jpg", description: "Glamorous look for any occasion", branchIds: ["b1", "b2", "b3"] },
  { id: "s12", name: "Gel Manicure", categoryId: "nail", price: 1200, duration: 45, rating: 4.7, reviewCount: 189, image: "/images/gel-mani.jpg", description: "Long-lasting gel polish with nail care", branchIds: ["b1", "b2", "b3"] },
  { id: "s13", name: "Luxury Pedicure", categoryId: "nail", price: 1800, duration: 60, rating: 4.8, reviewCount: 167, image: "/images/pedicure.jpg", description: "Relaxing foot spa with premium polish", branchIds: ["b1", "b2"] },
  { id: "s14", name: "Swedish Massage", categoryId: "spa", price: 4000, duration: 90, rating: 4.9, reviewCount: 201, image: "/images/swedish.jpg", description: "Full body relaxation massage", popular: true, branchIds: ["b1", "b2", "b3"] },
  { id: "s15", name: "Hot Stone Therapy", categoryId: "spa", price: 5500, duration: 90, rating: 4.8, reviewCount: 134, image: "/images/hot-stone.jpg", description: "Volcanic basalt stones for deep relaxation", branchIds: ["b1"] },
  { id: "s16", name: "Complete Bridal Package", categoryId: "bridal", price: 45000, duration: 480, rating: 5.0, reviewCount: 89, image: "/images/bridal-pkg.jpg", description: "Head-to-toe bridal transformation including makeup, hair, mehndi & spa", popular: true, branchIds: ["b1", "b2"], branchPricing: { b2: 42000 } },
  { id: "s17", name: "Groom Essentials", categoryId: "groom", price: 12000, duration: 180, rating: 4.8, reviewCount: 56, image: "/images/groom-pkg.jpg", description: "Complete grooming package for the modern groom", branchIds: ["b1", "b3"] },
];

export interface Branch {
  id: string;
  name: string;
  slug: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  openHours: string;
  weekendHours: string;
  rating: number;
  reviewCount: number;
  image: string;
  mapUrl: string;
  description: string;
  capacity: number;
  totalBookings: number;
  amenities: string[];
  gallery: string[];
}

export const branches: Branch[] = [
  {
    id: "b1", name: "Luxe Gulshan", slug: "gulshan", location: "Gulshan 2",
    address: "House 45, Road 135, Gulshan 2, Dhaka",
    phone: "+880 1700-111111", email: "gulshan@luxebeauty.com",
    openHours: "10:00 AM - 9:00 PM", weekendHours: "11:00 AM - 8:00 PM",
    rating: 4.9, reviewCount: 487, image: "/images/branch-gulshan.jpg", mapUrl: "#",
    description: "Our flagship branch in the heart of Gulshan. Featuring 12 treatment rooms, a VIP bridal suite, and a relaxation lounge with complimentary refreshments.",
    capacity: 12, totalBookings: 4520,
    amenities: ["VIP Bridal Suite", "Relaxation Lounge", "Free WiFi", "Valet Parking", "Complimentary Beverages", "Private Treatment Rooms"],
    gallery: ["/images/g-gulshan-1.jpg", "/images/g-gulshan-2.jpg", "/images/g-gulshan-3.jpg"],
  },
  {
    id: "b2", name: "Luxe Banani", slug: "banani", location: "Banani",
    address: "House 12, Road 11, Banani, Dhaka",
    phone: "+880 1700-222222", email: "banani@luxebeauty.com",
    openHours: "10:00 AM - 9:00 PM", weekendHours: "11:00 AM - 8:00 PM",
    rating: 4.8, reviewCount: 352, image: "/images/branch-banani.jpg", mapUrl: "#",
    description: "A serene oasis in Banani with a focus on skin care and spa treatments. Features state-of-the-art facial therapy rooms and a dedicated spa wing.",
    capacity: 8, totalBookings: 3180,
    amenities: ["Dedicated Spa Wing", "Skin Analysis Lab", "Free WiFi", "Street Parking", "Complimentary Tea"],
    gallery: ["/images/g-banani-1.jpg", "/images/g-banani-2.jpg", "/images/g-banani-3.jpg"],
  },
  {
    id: "b3", name: "Luxe Dhanmondi", slug: "dhanmondi", location: "Dhanmondi",
    address: "House 8, Road 27, Dhanmondi, Dhaka",
    phone: "+880 1700-333333", email: "dhanmondi@luxebeauty.com",
    openHours: "10:00 AM - 8:00 PM", weekendHours: "11:00 AM - 7:00 PM",
    rating: 4.7, reviewCount: 289, image: "/images/branch-dhanmondi.jpg", mapUrl: "#",
    description: "Our cozy Dhanmondi branch specializes in hair transformations and color artistry. Intimate setting with personalized attention from our expert colorists.",
    capacity: 6, totalBookings: 2340,
    amenities: ["Color Consultation Room", "Free WiFi", "Street Parking", "Complimentary Coffee"],
    gallery: ["/images/g-dhanmondi-1.jpg", "/images/g-dhanmondi-2.jpg", "/images/g-dhanmondi-3.jpg"],
  },
];

// Helper: get services for a specific branch
export function getServicesByBranch(branchId: string) {
  return services.filter((s) => s.branchIds.includes(branchId));
}

// Helper: get branch-specific price
export function getBranchPrice(service: Service, branchId: string) {
  return service.branchPricing?.[branchId] ?? service.price;
}

// Helper: get staff for a specific branch
export function getStaffByBranch(branchId: string) {
  return staff.filter((s) => s.branchId === branchId);
}

// Helper: get packages available at a branch
export function getPackagesByBranch(branchId: string) {
  return packages.filter((p) => p.branchIds.includes(branchId));
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  branchId: string;
  rating: number;
  avatar: string;
  bio: string;
  available: boolean;
}

export const staff: Staff[] = [
  { id: "st1", name: "Ayesha Rahman", role: "Senior Stylist", expertise: ["Hair Care", "Hair Color", "Bridal"], branchId: "b1", rating: 4.9, avatar: "/images/staff-1.jpg", bio: "10+ years of experience in luxury hair transformations", available: true },
  { id: "st2", name: "Nadia Hossain", role: "Makeup Artist", expertise: ["Makeup", "Bridal Package"], branchId: "b1", rating: 5.0, avatar: "/images/staff-2.jpg", bio: "Celebrity makeup artist with international training", available: true },
  { id: "st3", name: "Sadia Khan", role: "Skin Specialist", expertise: ["Facial", "Skin Treatment"], branchId: "b2", rating: 4.8, avatar: "/images/staff-3.jpg", bio: "Certified dermal therapist specializing in advanced facials", available: true },
  { id: "st4", name: "Fatima Begum", role: "Spa Therapist", expertise: ["Spa", "Nail Care"], branchId: "b2", rating: 4.7, avatar: "/images/staff-4.jpg", bio: "Trained in Balinese and Swedish massage techniques", available: false },
  { id: "st5", name: "Rashida Akter", role: "Hair Colorist", expertise: ["Hair Color", "Hair Care"], branchId: "b3", rating: 4.8, avatar: "/images/staff-5.jpg", bio: "Specializing in balayage and fashion colors", available: true },
  { id: "st6", name: "Tahmina Islam", role: "Nail Artist", expertise: ["Nail Care"], branchId: "b1", rating: 4.9, avatar: "/images/staff-6.jpg", bio: "Award-winning nail artist and nail art specialist", available: true },
];

export interface Package {
  id: string;
  name: string;
  type: "bridal" | "membership" | "seasonal";
  price: number;
  originalPrice: number;
  discount: number;
  services: string[];
  image: string;
  description: string;
  badge?: string;
  branchIds: string[]; // branches that offer this package
}

export const packages: Package[] = [
  { id: "p1", name: "Royal Bridal", type: "bridal", price: 45000, originalPrice: 60000, discount: 25, services: ["Bridal Makeup", "Hair Styling", "Mehndi", "Full Body Spa", "Manicure & Pedicure", "Facial"], image: "/images/pkg-bridal.jpg", description: "The ultimate bridal transformation package", badge: "Most Popular", branchIds: ["b1", "b2"] },
  { id: "p2", name: "Glow Monthly", type: "membership", price: 8000, originalPrice: 12000, discount: 33, services: ["2x Facials", "1x Hair Spa", "1x Manicure", "1x Pedicure"], image: "/images/pkg-monthly.jpg", description: "Monthly self-care routine for radiant skin", badge: "Best Value", branchIds: ["b1", "b2", "b3"] },
  { id: "p3", name: "Summer Refresh", type: "seasonal", price: 6000, originalPrice: 9000, discount: 33, services: ["Hydra Facial", "Hair Spa", "Full Body Scrub", "Gel Manicure"], image: "/images/pkg-summer.jpg", description: "Beat the heat with this refreshing combo", badge: "Limited Time", branchIds: ["b1", "b2", "b3"] },
  { id: "p4", name: "Wedding Season Special", type: "seasonal", price: 35000, originalPrice: 50000, discount: 30, services: ["Bridal Makeup", "Hair Styling", "Pre-wedding Facial Pack", "Spa"], image: "/images/pkg-wedding.jpg", description: "Complete wedding season beauty package", branchIds: ["b1"] },
];

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  review: string;
  service: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Samira Ahmed", avatar: "/images/client-1.jpg", rating: 5, review: "Absolutely loved my bridal look! Nadia is incredibly talented. Every guest complimented my makeup.", service: "Bridal Makeup", date: "2 weeks ago" },
  { id: "t2", name: "Priya Das", avatar: "/images/client-2.jpg", rating: 5, review: "The best keratin treatment I've ever had. My hair feels like silk! Will definitely come back.", service: "Keratin Treatment", date: "1 month ago" },
  { id: "t3", name: "Farhana Begum", avatar: "/images/client-3.jpg", rating: 4, review: "The spa experience here is next level. So relaxing and the staff are incredibly professional.", service: "Swedish Massage", date: "3 weeks ago" },
  { id: "t4", name: "Maliha Khan", avatar: "/images/client-4.jpg", rating: 5, review: "My go-to salon for everything! The gold facial left my skin glowing for days.", service: "Gold Facial", date: "1 week ago" },
  { id: "t5", name: "Tanisha Roy", avatar: "/images/client-5.jpg", rating: 5, review: "The balayage was perfect. Exactly what I showed in the reference photos. Amazing colorist!", service: "Balayage", date: "2 months ago" },
];

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  { id: "bl1", title: "10 Hair Care Tips for the Humid Season", excerpt: "Keep your hair frizz-free and gorgeous even during monsoon with these expert-approved tips.", category: "Hair Care", image: "/images/blog-1.jpg", date: "May 10, 2026", readTime: "5 min" },
  { id: "bl2", title: "The Ultimate Bridal Beauty Timeline", excerpt: "Plan your pre-wedding beauty routine months in advance for that perfect bridal glow.", category: "Bridal", image: "/images/blog-2.jpg", date: "May 5, 2026", readTime: "8 min" },
  { id: "bl3", title: "Why Hydra Facials Are Worth the Hype", excerpt: "Discover why this multi-step facial treatment has become the most requested service.", category: "Skin Care", image: "/images/blog-3.jpg", date: "Apr 28, 2026", readTime: "4 min" },
];

export interface TimeSlot {
  time: string;
  available: boolean;
}

export const timeSlots: TimeSlot[] = [
  { time: "10:00 AM", available: true },
  { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: false },
  { time: "11:30 AM", available: true },
  { time: "12:00 PM", available: true },
  { time: "12:30 PM", available: false },
  { time: "1:00 PM", available: true },
  { time: "1:30 PM", available: true },
  { time: "2:00 PM", available: true },
  { time: "2:30 PM", available: false },
  { time: "3:00 PM", available: true },
  { time: "3:30 PM", available: true },
  { time: "4:00 PM", available: true },
  { time: "4:30 PM", available: true },
  { time: "5:00 PM", available: false },
  { time: "5:30 PM", available: true },
  { time: "6:00 PM", available: true },
  { time: "6:30 PM", available: true },
  { time: "7:00 PM", available: true },
  { time: "7:30 PM", available: false },
  { time: "8:00 PM", available: true },
];

// Admin Dashboard Mock Data
export interface DashboardStats {
  totalBookings: number;
  revenue: number;
  newCustomers: number;
  avgRating: number;
  bookingsChange: number;
  revenueChange: number;
  customersChange: number;
}

export const dashboardStats: DashboardStats = {
  totalBookings: 1247,
  revenue: 2850000,
  newCustomers: 89,
  avgRating: 4.8,
  bookingsChange: 12.5,
  revenueChange: 8.3,
  customersChange: 15.2,
};

export interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  service: string;
  staff: string;
  branch: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled" | "pending";
  amount: number;
}

export const appointments: Appointment[] = [
  { id: "a1", customerName: "Samira Ahmed", customerPhone: "+880 1711-111111", service: "Bridal Makeup", staff: "Nadia Hossain", branch: "Luxe Gulshan", date: "2026-05-16", time: "10:00 AM", status: "upcoming", amount: 15000 },
  { id: "a2", customerName: "Priya Das", customerPhone: "+880 1722-222222", service: "Keratin Treatment", staff: "Ayesha Rahman", branch: "Luxe Gulshan", date: "2026-05-16", time: "11:00 AM", status: "upcoming", amount: 5500 },
  { id: "a3", customerName: "Farhana Begum", customerPhone: "+880 1733-333333", service: "Swedish Massage", staff: "Fatima Begum", branch: "Luxe Banani", date: "2026-05-15", time: "2:00 PM", status: "pending", amount: 4000 },
  { id: "a4", customerName: "Maliha Khan", customerPhone: "+880 1744-444444", service: "Gold Facial", staff: "Sadia Khan", branch: "Luxe Banani", date: "2026-05-14", time: "3:00 PM", status: "completed", amount: 3000 },
  { id: "a5", customerName: "Tanisha Roy", customerPhone: "+880 1755-555555", service: "Balayage", staff: "Rashida Akter", branch: "Luxe Dhanmondi", date: "2026-05-14", time: "1:00 PM", status: "completed", amount: 8000 },
  { id: "a6", customerName: "Nusrat Jahan", customerPhone: "+880 1766-666666", service: "Party Makeup", staff: "Nadia Hossain", branch: "Luxe Gulshan", date: "2026-05-13", time: "4:00 PM", status: "cancelled", amount: 5000 },
  { id: "a7", customerName: "Rima Sultana", customerPhone: "+880 1777-777777", service: "Gel Manicure", staff: "Tahmina Islam", branch: "Luxe Gulshan", date: "2026-05-16", time: "12:00 PM", status: "upcoming", amount: 1200 },
  { id: "a8", customerName: "Kanika Sen", customerPhone: "+880 1788-888888", service: "Hydra Facial", staff: "Sadia Khan", branch: "Luxe Banani", date: "2026-05-15", time: "11:30 AM", status: "pending", amount: 4500 },
];

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  totalBookings: number;
  totalSpent: number;
  loyaltyPoints: number;
  membershipTier: "Bronze" | "Silver" | "Gold" | "Platinum";
  joinDate: string;
  lastVisit: string;
}

export const customers: Customer[] = [
  { id: "c1", name: "Samira Ahmed", email: "samira@email.com", phone: "+880 1711-111111", avatar: "/images/client-1.jpg", totalBookings: 24, totalSpent: 125000, loyaltyPoints: 2500, membershipTier: "Gold", joinDate: "2024-01-15", lastVisit: "2026-05-14" },
  { id: "c2", name: "Priya Das", email: "priya@email.com", phone: "+880 1722-222222", avatar: "/images/client-2.jpg", totalBookings: 18, totalSpent: 89000, loyaltyPoints: 1780, membershipTier: "Silver", joinDate: "2024-03-20", lastVisit: "2026-05-12" },
  { id: "c3", name: "Farhana Begum", email: "farhana@email.com", phone: "+880 1733-333333", avatar: "/images/client-3.jpg", totalBookings: 42, totalSpent: 310000, loyaltyPoints: 6200, membershipTier: "Platinum", joinDate: "2023-06-10", lastVisit: "2026-05-15" },
  { id: "c4", name: "Maliha Khan", email: "maliha@email.com", phone: "+880 1744-444444", avatar: "/images/client-4.jpg", totalBookings: 8, totalSpent: 35000, loyaltyPoints: 700, membershipTier: "Bronze", joinDate: "2025-11-01", lastVisit: "2026-05-10" },
  { id: "c5", name: "Tanisha Roy", email: "tanisha@email.com", phone: "+880 1755-555555", avatar: "/images/client-5.jpg", totalBookings: 31, totalSpent: 195000, loyaltyPoints: 3900, membershipTier: "Gold", joinDate: "2023-09-05", lastVisit: "2026-05-14" },
];

export const revenueData = [
  { month: "Jan", revenue: 420000, bookings: 180 },
  { month: "Feb", revenue: 380000, bookings: 165 },
  { month: "Mar", revenue: 510000, bookings: 220 },
  { month: "Apr", revenue: 470000, bookings: 198 },
  { month: "May", revenue: 560000, bookings: 245 },
];

export const popularServicesData = [
  { name: "Bridal Makeup", bookings: 89, revenue: 1335000 },
  { name: "Keratin Treatment", bookings: 67, revenue: 368500 },
  { name: "Gold Facial", bookings: 54, revenue: 162000 },
  { name: "Swedish Massage", bookings: 48, revenue: 192000 },
  { name: "Balayage", bookings: 42, revenue: 336000 },
];
