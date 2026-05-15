"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  services,
  serviceCategories,
  branches,
  staff,
  timeSlots,
} from "@/lib/mock-data";
import {
  Star,
  Clock,
  MapPin,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Calendar,
  User,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const steps = [
  { id: 1, title: "Service", icon: Sparkles },
  { id: 2, title: "Branch", icon: MapPin },
  { id: 3, title: "Stylist", icon: User },
  { id: 4, title: "Date & Time", icon: Calendar },
  { id: 5, title: "Your Info", icon: User },
  { id: 6, title: "Payment", icon: CreditCard },
  { id: 7, title: "Confirm", icon: CheckCircle2 },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedStaff, setSelectedStaff] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const canProceed = () => {
    switch (step) {
      case 1: return !!selectedService;
      case 2: return !!selectedBranch;
      case 3: return true; // Staff is optional
      case 4: return !!selectedDate && !!selectedTime;
      case 5: return !!customerInfo.name && !!customerInfo.phone;
      case 6: return !!paymentMethod;
      default: return true;
    }
  };

  const filteredServices = selectedCategory
    ? services.filter((s) => s.categoryId === selectedCategory)
    : services;

  const branchStaff = selectedBranch
    ? staff.filter((s) => s.branchId === selectedBranch && s.available)
    : [];

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d.toISOString().split("T")[0],
      day: d.toLocaleDateString("en", { weekday: "short" }),
      num: d.getDate(),
      month: d.toLocaleDateString("en", { month: "short" }),
    };
  });

  const selectedServiceData = services.find((s) => s.id === selectedService);
  const selectedBranchData = branches.find((b) => b.id === selectedBranch);
  const selectedStaffData = staff.find((s) => s.id === selectedStaff);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold">
              Book Your <span className="gradient-text">Appointment</span>
            </h1>
            <p className="text-muted-foreground mt-2">Follow the steps below to schedule your visit</p>
          </motion.div>

          {/* Progress Steps */}
          <div className="mb-10">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
              <div
                className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-primary to-gold transition-all duration-500"
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              />
              {steps.map((s) => (
                <div
                  key={s.id}
                  className="relative flex flex-col items-center gap-2 z-10"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      step >= s.id
                        ? "bg-gradient-to-br from-primary to-gold text-white shadow-lg shadow-primary/20"
                        : "bg-card border-2 border-border text-muted-foreground"
                    }`}
                  >
                    {step > s.id ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <s.icon className="w-4 h-4" />
                    )}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                    {s.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-2xl border border-border/50 p-6 sm:p-8 min-h-[400px]"
            >
              {/* Step 1: Select Service */}
              {step === 1 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-6">Choose a Service</h2>
                  
                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <button
                      onClick={() => setSelectedCategory("")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        !selectedCategory ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"
                      }`}
                    >
                      All
                    </button>
                    {serviceCategories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"
                        }`}
                      >
                        {cat.icon} {cat.name}
                      </button>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                    {filteredServices.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          selectedService === service.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                            : "border-border/50 hover:border-gold/30"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{service.name}</h3>
                            <p className="text-xs text-muted-foreground mt-0.5">{service.description}</p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-sm font-bold text-primary">৳{service.price.toLocaleString()}</span>
                              <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                                <Clock className="w-3 h-3" />{service.duration}m
                              </span>
                              <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                                <Star className="w-3 h-3 text-gold fill-gold" />{service.rating}
                              </span>
                            </div>
                          </div>
                          {selectedService === service.id && (
                            <Check className="w-5 h-5 text-primary shrink-0" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Select Branch */}
              {step === 2 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-6">Choose a Branch</h2>
                  <div className="grid gap-4">
                    {branches.map((branch) => (
                      <button
                        key={branch.id}
                        onClick={() => setSelectedBranch(branch.id)}
                        className={`p-5 rounded-xl border text-left transition-all ${
                          selectedBranch === branch.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                            : "border-border/50 hover:border-gold/30"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{branch.name}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3" />{branch.address}
                            </p>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />{branch.openHours}
                              </span>
                              <span className="text-xs flex items-center gap-0.5">
                                <Star className="w-3 h-3 text-gold fill-gold" />{branch.rating}
                              </span>
                            </div>
                          </div>
                          {selectedBranch === branch.id && <Check className="w-5 h-5 text-primary" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Select Staff */}
              {step === 3 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-2">Choose a Stylist</h2>
                  <p className="text-sm text-muted-foreground mb-6">Optional — skip to let us assign the best available</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {branchStaff.length > 0 ? branchStaff.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedStaff(selectedStaff === s.id ? "" : s.id)}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          selectedStaff === s.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                            : "border-border/50 hover:border-gold/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center text-lg font-bold text-primary">
                            {s.name[0]}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm">{s.name}</h3>
                            <p className="text-xs text-muted-foreground">{s.role}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-3 h-3 text-gold fill-gold" />
                              <span className="text-xs font-medium">{s.rating}</span>
                            </div>
                          </div>
                          {selectedStaff === s.id && <Check className="w-5 h-5 text-primary" />}
                        </div>
                      </button>
                    )) : (
                      <p className="text-muted-foreground col-span-2 text-center py-8">
                        Please select a branch first to see available staff.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Date & Time */}
              {step === 4 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-6">Pick Date & Time</h2>
                  
                  {/* Date Selector */}
                  <div className="mb-6">
                    <h3 className="text-sm font-medium mb-3">Select Date</h3>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {dates.map((d) => (
                        <button
                          key={d.date}
                          onClick={() => setSelectedDate(d.date)}
                          className={`flex flex-col items-center px-4 py-3 rounded-xl border min-w-[70px] transition-all ${
                            selectedDate === d.date
                              ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                              : "border-border/50 hover:border-gold/30"
                          }`}
                        >
                          <span className="text-xs font-medium">{d.day}</span>
                          <span className="text-lg font-bold">{d.num}</span>
                          <span className="text-xs">{d.month}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  {selectedDate && (
                    <div>
                      <h3 className="text-sm font-medium mb-3">Available Slots</h3>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => slot.available && setSelectedTime(slot.time)}
                            disabled={!slot.available}
                            className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                              selectedTime === slot.time
                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                : slot.available
                                ? "border border-border/50 hover:border-gold/30"
                                : "bg-muted text-muted-foreground/40 cursor-not-allowed line-through"
                            }`}
                          >
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 5: Customer Info */}
              {step === 5 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-6">Your Information</h2>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
                      <Input
                        placeholder="Enter your name"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Phone Number *</label>
                      <Input
                        placeholder="+880 1XXX-XXXXXX"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Email</label>
                      <Input
                        placeholder="your@email.com"
                        type="email"
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Special Notes</label>
                      <Textarea
                        placeholder="Any special requests or allergies..."
                        value={customerInfo.notes}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                        className="rounded-xl resize-none"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Payment */}
              {step === 6 && (
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-6">Payment Method</h2>
                  <div className="space-y-3 max-w-md">
                    {[
                      { id: "cash", name: "Cash on Visit", desc: "Pay at the salon" },
                      { id: "bkash", name: "bKash", desc: "Mobile banking" },
                      { id: "nagad", name: "Nagad", desc: "Mobile banking" },
                      { id: "card", name: "Card / Stripe", desc: "Visa, Mastercard" },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                          paymentMethod === method.id
                            ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                            : "border-border/50 hover:border-gold/30"
                        }`}
                      >
                        <div>
                          <h3 className="font-semibold text-sm">{method.name}</h3>
                          <p className="text-xs text-muted-foreground">{method.desc}</p>
                        </div>
                        {paymentMethod === method.id && <Check className="w-5 h-5 text-primary" />}
                      </button>
                    ))}
                  </div>

                  {/* Summary */}
                  {selectedServiceData && (
                    <div className="mt-8 p-4 rounded-xl bg-accent border border-border/50">
                      <h3 className="font-semibold text-sm mb-3">Order Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{selectedServiceData.name}</span>
                          <span>৳{selectedServiceData.price.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between border-t border-border pt-2 font-bold">
                          <span>Total</span>
                          <span className="text-primary">৳{selectedServiceData.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 7: Confirmation */}
              {step === 7 && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/20">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>

                  <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold mb-2">
                    Booking Confirmed!
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Your appointment has been scheduled. A confirmation has been sent.
                  </p>

                  <div className="bg-accent rounded-xl p-6 max-w-sm mx-auto text-left space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Booking ID</span>
                      <span className="font-mono font-bold">LB-{Math.random().toString(36).substring(2, 8).toUpperCase()}</span>
                    </div>
                    {selectedServiceData && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service</span>
                        <span className="font-medium">{selectedServiceData.name}</span>
                      </div>
                    )}
                    {selectedBranchData && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Branch</span>
                        <span className="font-medium">{selectedBranchData.name}</span>
                      </div>
                    )}
                    {selectedStaffData && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stylist</span>
                        <span className="font-medium">{selectedStaffData.name}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-medium">{selectedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    {selectedServiceData && (
                      <div className="flex justify-between border-t border-border pt-2 font-bold">
                        <span>Total</span>
                        <span className="text-primary">৳{selectedServiceData.price.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          {step < 7 && (
            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="rounded-xl"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back
              </Button>
              <Button
                onClick={() => setStep((s) => Math.min(7, s + 1))}
                disabled={!canProceed()}
                className="rounded-xl bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
              >
                {step === 6 ? "Confirm Booking" : "Continue"}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
