"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CreditCard,
  User,
  Mail,
  Phone,
  ShieldCheck,
  Lock,
  ArrowRight,
  Ticket,
  Bus,
  Calendar,
  Clock,
  Download,
  Check,
} from "lucide-react";

export function BookingConfirmContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const from = searchParams.get("from") || "Toronto";
  const to = searchParams.get("to") || "Montreal";
  const dateStr = searchParams.get("date") || "";
  const departure = searchParams.get("departure") || "06:00";
  const arrival = searchParams.get("arrival") || "11:30";
  const operatorName = searchParams.get("operator") || "ViaBus Premium";
  const busType = searchParams.get("busType") || "AC Sleeper";
  const seatsStr = searchParams.get("seats") || "Auto-Assigned";
  const total = searchParams.get("total") || "45";
  const seats = seatsStr.split(",");

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setBookingId(`VB-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);
      setIsSuccess(true);
    }, 2000);
  };

  // ── SUCCESS ──────────────────────────────────────────────────
  if (isSuccess) {
    return (
      <div className="flex-1 min-h-screen flex items-center justify-center px-4 bg-white">
        <div className="w-full max-w-[480px] text-center py-20">
          <div className="w-14 h-14 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <Check className="w-7 h-7 text-cyan-600" />
          </div>

          <h2 className="text-[28px] font-semibold text-zinc-900 tracking-tight mb-2">
            Booking Confirmed
          </h2>
          <p className="text-[14px] text-zinc-500 mb-8">
            Your tickets have been sent to your email.
          </p>

          {/* Ticket */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-6 text-left mb-6">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-200">
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider mb-0.5">Booking ID</p>
                <p className="text-[16px] font-semibold text-cyan-600 tracking-wider">{bookingId}</p>
              </div>
              <Ticket className="w-5 h-5 text-zinc-400" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider mb-0.5">Route</p>
                <p className="text-[13px] font-medium text-zinc-900">{from} → {to}</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider mb-0.5">Date</p>
                <p className="text-[13px] font-medium text-zinc-900">{dateStr || "Mar 20, 2026"}</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider mb-0.5">Carrier</p>
                <p className="text-[13px] font-medium text-zinc-900">{operatorName}</p>
              </div>
              <div>
                <p className="text-[11px] text-zinc-400 uppercase tracking-wider mb-0.5">Seats</p>
                <p className="text-[13px] font-medium text-zinc-900">{seats.join(", ")}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-200">
              <button className="text-[12px] text-cyan-600 font-medium flex items-center gap-1.5 hover:text-cyan-700">
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>
              <div className="text-right">
                <p className="text-[11px] text-zinc-400 mb-0.5">Paid</p>
                <p className="text-[20px] font-semibold text-zinc-900">${total}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="px-4 py-2 text-[13px] text-zinc-700 bg-zinc-100 rounded-md hover:bg-zinc-200 transition-colors"
            >
              Book Another
            </button>
            <button
              onClick={() => router.push("/help")}
              className="px-4 py-2 text-[13px] text-white bg-zinc-900 rounded-md hover:bg-zinc-800 transition-colors"
            >
              Need Help?
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── CHECKOUT FORM ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[12px] text-zinc-400 font-medium mb-2">Step 3 of 3</p>
          <h1 className="text-[28px] font-semibold text-zinc-900 tracking-tight mb-1">Checkout</h1>
          <p className="text-[14px] text-zinc-500">Review your details and complete payment.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Forms */}
          <div className="flex-1 space-y-5">
            <form onSubmit={handlePayment} className="space-y-5">
              
              {/* Passenger */}
              <div className="border border-zinc-200 rounded-lg p-6">
                <h2 className="text-[15px] font-medium text-zinc-900 mb-5 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-zinc-900 text-white text-[11px] flex items-center justify-center font-medium">1</span>
                  Passenger Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input required type="text" placeholder="John Doe" className="w-full h-11 pl-10 pr-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input required type="email" placeholder="john@example.com" className="w-full h-11 pl-10 pr-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400" />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full h-11 pl-10 pr-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none placeholder:text-zinc-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="border border-zinc-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-[15px] font-medium text-zinc-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-zinc-900 text-white text-[11px] flex items-center justify-center font-medium">2</span>
                    Payment
                  </h2>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-0.5 bg-zinc-100 rounded text-[9px] font-medium text-zinc-500">VISA</span>
                    <span className="px-2 py-0.5 bg-zinc-100 rounded text-[9px] font-medium text-zinc-500">MC</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">Card Number</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input required type="text" placeholder="0000 0000 0000 0000" maxLength={19} className="w-full h-11 pl-10 pr-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none tracking-wider placeholder:text-zinc-400 placeholder:tracking-normal" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">Expiry</label>
                      <input required type="text" placeholder="MM/YY" maxLength={5} className="w-full h-11 px-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none text-center placeholder:text-zinc-400" />
                    </div>
                    <div>
                      <label className="flex items-center gap-1 text-[11px] text-zinc-400 uppercase tracking-wider mb-1.5">
                        CVV <ShieldCheck className="w-3 h-3 text-cyan-500" />
                      </label>
                      <input required type="password" placeholder="•••" maxLength={3} className="w-full h-11 px-3 rounded-md bg-zinc-50 border border-zinc-200 focus:bg-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition-all text-[14px] text-zinc-900 outline-none text-center placeholder:text-zinc-400" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-100">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full h-12 rounded-md bg-zinc-900 text-white text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-zinc-800 disabled:opacity-60 transition-colors"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5 text-cyan-400" />
                        Pay ${total}
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-zinc-400 mt-3 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                    256-bit SSL encrypted
                  </p>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:w-[320px] shrink-0">
            <div className="border border-zinc-200 rounded-lg p-6 sticky top-24">
              <h3 className="text-[15px] font-medium text-zinc-900 mb-5 pb-4 border-b border-zinc-100">
                Order Summary
              </h3>

              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-md bg-zinc-900 flex items-center justify-center">
                  <Bus className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-zinc-900">{from} to {to}</p>
                  <p className="text-[12px] text-cyan-600">{operatorName}</p>
                </div>
              </div>

              <div className="space-y-2.5 mb-5">
                {[
                  { icon: Calendar, label: "Date", value: dateStr || "Mar 20, 2026" },
                  { icon: Clock, label: "Time", value: `${departure} → ${arrival}` },
                  { icon: Ticket, label: `Seats (${seats.length})`, value: seats.join(", ") },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-zinc-50 rounded-md px-3 py-2.5 text-[13px]">
                    <item.icon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <div className="flex-1">
                      <span className="text-zinc-400">{item.label}</span>
                    </div>
                    <span className="text-zinc-900 font-medium">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-100 space-y-2">
                <div className="flex justify-between text-[13px]">
                  <span className="text-zinc-500">Subtotal</span>
                  <span className="text-zinc-900">${total}</span>
                </div>
                <div className="flex justify-between text-[13px]">
                  <span className="text-zinc-500">Fees</span>
                  <span className="text-cyan-600 font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" /> Included
                  </span>
                </div>
                <div className="flex justify-between items-end pt-3 mt-2 border-t border-zinc-100">
                  <span className="text-[13px] text-zinc-500">Total</span>
                  <span className="text-[24px] font-semibold text-zinc-900">${total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
