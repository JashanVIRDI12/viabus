"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  Bus,
  MapPin,
  Clock,
  ArrowRight,
  User,
  X,
  Armchair,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Ticket,
} from "lucide-react";

type SeatStatus = "available" | "booked" | "selected" | "ladies";

interface Seat {
  id: string;
  row: number;
  col: number;
  status: SeatStatus;
  price: number;
}

const generateSeats = (basePrice: number): Seat[] => {
  const seats: Seat[] = [];
  const bookedIds = new Set(["1A", "2C", "3B", "4D", "5A", "6C", "7A", "8B", "2D", "5C"]);
  const ladiesIds = new Set(["3D", "4C"]);

  for (let row = 1; row <= 10; row++) {
    const cols = ["A", "B", "C", "D"];
    cols.forEach((col, colIdx) => {
      const id = `${row}${col}`;
      let status: SeatStatus = "available";
      if (bookedIds.has(id)) status = "booked";
      if (ladiesIds.has(id)) status = "ladies";

      // Window seats cost slightly more
      const isWindow = colIdx === 0 || colIdx === 3;
      const price = isWindow ? basePrice + 3 : basePrice;

      seats.push({ id, row, col: colIdx, status, price });
    });
  }
  return seats;
};

const SeatComponent = ({ seat, isSelected, onClick, disabled, delay }: any) => {
  const getColors = () => {
    if (isSelected)
      return "bg-[#e94560] text-white border-[#c23152] shadow-[0_4px_15px_rgba(233,69,96,0.4)] shadow-inner drop-shadow-lg";
    if (seat.status === "booked")
      return "bg-gray-100/80 text-gray-300 border-gray-200 cursor-not-allowed opacity-50";
    if (seat.status === "ladies")
      return "bg-pink-50 text-pink-500 border-pink-200 hover:bg-pink-100 hover:border-pink-300 shadow-sm cursor-pointer";
    return "bg-white text-gray-500 border-gray-200 hover:border-[#4a90d9] hover:bg-blue-50 hover:text-[#4a90d9] shadow-sm cursor-pointer";
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 200, 
        damping: 15, 
        delay 
      }}
      whileHover={!disabled ? { scale: 1.1, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.9 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={`relative h-12 rounded-xl border-2 flex flex-col items-center justify-center transition-colors duration-300 group overflow-hidden ${getColors()}`}
    >
      <span className="text-[13px] font-black z-10">{seat.id}</span>
      {isSelected && (
        <motion.div
          layoutId="seatSelectedRing"
          className="absolute inset-0 bg-white/20 z-0"
          initial={{ opacity: 0, scale: 2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.button>
  );
};

export function SeatSelectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "Toronto";
  const to = searchParams.get("to") || "Montreal";
  const dateStr = searchParams.get("date") || "";
  const departure = searchParams.get("departure") || "06:00";
  const arrival = searchParams.get("arrival") || "11:30";
  const basePrice = parseInt(searchParams.get("price") || "45");
  const operatorName = searchParams.get("operator") || "ViaBus Premium";
  const busType = searchParams.get("busType") || "AC Sleeper";
  const busId = searchParams.get("busId") || "VB-1001";
  const maxPassengers = parseInt(searchParams.get("passengers") || "1");

  const [seats, setSeats] = useState(() => generateSeats(basePrice));
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isConfirming, setIsConfirming] = useState(false);

  const toggleSeat = (seatId: string) => {
    const seat = seats.find((s) => s.id === seatId);
    if (!seat || seat.status === "booked") return;

    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      }
      if (prev.length >= maxPassengers) {
        // Pop the first, push the new
        return [...prev.slice(1), seatId];
      }
      return [...prev, seatId];
    });
  };

  const totalPrice = useMemo(() => {
    return selectedSeats.reduce((sum, id) => {
      const seat = seats.find((s) => s.id === id);
      return sum + (seat?.price || 0);
    }, 0);
  }, [selectedSeats, seats]);

  const handleContinue = () => {
    if (selectedSeats.length === 0) return;
    setIsConfirming(true);
    setTimeout(() => {
      const params = new URLSearchParams({
        busId,
        from,
        to,
        date: dateStr,
        departure,
        arrival,
        operator: operatorName,
        busType,
        seats: selectedSeats.join(","),
        total: totalPrice.toString(),
        passengers: maxPassengers.toString(),
      });
      router.push(`/booking/confirm?${params.toString()}`);
    }, 800); // Wait for transition animation
  };

  return (
    <div className="flex-1 max-w-[1280px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-12 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-[#4a90d9]/5 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-8 relative z-10"
      >
        <div>
          <div className="inline-flex items-center gap-2 bg-[#4a90d9]/10 text-[#4a90d9] rounded-full px-4 py-1.5 mb-4 text-[12px] font-bold uppercase tracking-wider">
            <Bus className="w-3.5 h-3.5" />
            Step 2 of 3
          </div>
          <h1 className="text-[36px] md:text-[42px] font-extrabold text-[#1a1a2e] tracking-tight leading-none mb-3">
            Select Your Seats
          </h1>
          <p className="text-[16px] text-gray-500 font-medium">
            <span className="text-[#1a1a2e] font-bold">{operatorName}</span> · {busType} · {from} → {to}
          </p>
        </div>
        
        <div className="mt-6 md:mt-0 flex items-center justify-center md:justify-end gap-2 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="text-center px-4">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Passengers</p>
            <p className="text-[20px] font-black text-[#1a1a2e]">{selectedSeats.length} / {maxPassengers}</p>
          </div>
          <div className="w-[1px] h-10 bg-gray-100 mx-2" />
          <div className="text-center px-4">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
            <p className="text-[20px] font-black text-[#e94560]">${totalPrice}</p>
          </div>
        </div>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 relative z-10">
        {/* Seat Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          className="flex-1 max-w-[500px] mx-auto lg:mx-0 w-full"
        >
          <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-2xl shadow-gray-200/50 relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-gray-50 to-transparent pointer-events-none" />
            
            <div className="max-w-[340px] mx-auto relative z-10">
              {/* Steering wheel & Driver */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center justify-between mb-10 pb-6 border-b-2 border-dashed border-gray-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center shadow-inner relative overflow-hidden">
                  <div className="absolute right-2 w-4 h-[2px] bg-gray-300 rounded-full" />
                  <div className="absolute bottom-2 w-4 h-[2px] bg-gray-300 rounded-full rotate-45" />
                  <User className="w-6 h-6 text-gray-400" />
                </div>
                <div className="text-center">
                  <span className="bg-gray-100 text-gray-400 px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase">
                    Driver
                  </span>
                </div>
                <div className="w-16 h-10 rounded-xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center">
                  <span className="text-[10px] font-black text-gray-400 tracking-widest">
                    DOOR
                  </span>
                </div>
              </motion.div>

              {/* Column labels */}
              <div className="grid grid-cols-[1fr_1fr_40px_1fr_1fr] gap-3 mb-6 px-1">
                {["Win", "Ais", "", "Ais", "Win"].map((label, i) => (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    key={i}
                    className="text-[10px] text-gray-400 font-extrabold text-center uppercase tracking-widest"
                  >
                    {label}
                  </motion.span>
                ))}
              </div>

              {/* Seat Grid */}
              <div className="space-y-4">
                {Array.from({ length: 10 }, (_, row) => {
                  const rowSeats = seats.filter((s) => s.row === row + 1);
                  return (
                    <div
                      key={row}
                      className="grid grid-cols-[1fr_1fr_40px_1fr_1fr] gap-3 relative"
                    >
                      {/* Optional row number marker */}
                      <div className="absolute -left-8 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-300 w-4 text-center">
                        {row + 1}
                      </div>

                      {rowSeats.slice(0, 2).map((seat) => (
                        <SeatComponent 
                          key={seat.id} 
                          seat={seat} 
                          isSelected={selectedSeats.includes(seat.id)}
                          disabled={seat.status === "booked"}
                          onClick={() => toggleSeat(seat.id)}
                          delay={0.3 + (row * 0.05) + (seat.col * 0.02)}
                        />
                      ))}
                      
                      {/* Aisle running down */}
                      <div className="relative flex justify-center h-full">
                        {row !== 9 && <div className="absolute top-0 bottom-[-16px] w-[2px] bg-gray-50" />}
                      </div> 
                      
                      {rowSeats.slice(2, 4).map((seat) => (
                        <SeatComponent 
                          key={seat.id} 
                          seat={seat} 
                          isSelected={selectedSeats.includes(seat.id)}
                          disabled={seat.status === "booked"}
                          onClick={() => toggleSeat(seat.id)}
                          delay={0.3 + (row * 0.05) + ((seat.col + 2) * 0.02)}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* Legend placed inside the bottom of the bus map */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-12 pt-6 border-t-2 border-dashed border-gray-100 flex items-center justify-center gap-4 flex-wrap"
              >
                 {[
                  { color: "bg-white border-gray-200", label: "Available" },
                  {
                    color: "bg-[#e94560] border-[#c23152]",
                    label: "Selected",
                  },
                  { color: "bg-gray-100 border-gray-200 opacity-50", label: "Booked" },
                  { color: "bg-pink-50 border-pink-200", label: "Ladies" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-md border-2 ${item.color} shadow-sm`} />
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Booking Summary Floating Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="lg:w-[400px]"
        >
          <div className="bg-[#1a1a2e] text-white rounded-[32px] p-8 shadow-2xl shadow-[#1a1a2e]/40 sticky top-28 overflow-hidden relative">
            {/* Dark background decor */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-[#4a90d9] to-transparent rounded-full blur-[80px] opacity-30 pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-tr from-[#e94560] to-transparent rounded-full blur-[80px] opacity-20 pointer-events-none" />

            <div className="relative z-10">
              <h3 className="text-[20px] font-extrabold mb-8 flex items-center gap-3">
                <Ticket className="w-5 h-5 text-[#4a90d9]" />
                Trip Summary
              </h3>

              {/* Route info */}
              <div className="space-y-0 relative pl-[20px] mb-8">
                {/* Custom animated travel line */}
                <div className="absolute left-[7px] top-[24px] bottom-[24px] w-[2px] bg-white/10 rounded-full">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: "100%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                    className="absolute top-0 left-0 w-full bg-gradient-to-b from-green-400 to-[#e94560] rounded-full"
                  />
                </div>

                <div className="relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: "spring" }}
                    className="absolute -left-[20px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1a1a2e] border-[3px] border-green-400 rounded-full z-10"
                  />
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mb-2 backdrop-blur-md">
                    <p className="text-[18px] font-bold text-white tracking-tight">{from}</p>
                    <p className="text-[13px] text-white/50 font-medium">Departs at {departure}</p>
                  </div>
                </div>

                <div className="relative">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                    className="absolute -left-[20px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1a1a2e] border-[3px] border-[#e94560] rounded-full z-10"
                  />
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/5 mt-2 backdrop-blur-md">
                    <p className="text-[18px] font-bold text-white tracking-tight">{to}</p>
                    <p className="text-[13px] text-white/50 font-medium">Arrives at {arrival}</p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-white/10 mb-8" />

              {/* Selected seats list with fluid animations */}
              <div className="mb-8 min-h-[100px]">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[12px] font-bold text-white/50 uppercase tracking-widest">
                    Selected Seats
                  </h4>
                  <span className="bg-white/10 px-3 py-1 rounded-full text-[12px] font-bold">
                    {selectedSeats.length} / {maxPassengers}
                  </span>
                </div>

                <LayoutGroup>
                  <motion.div layout className="space-y-3">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {selectedSeats.map((seatId, idx) => {
                        const seat = seats.find((s) => s.id === seatId);
                        return (
                          <motion.div
                            key={seatId}
                            layout
                            initial={{ opacity: 0, scale: 0.8, x: -20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8, x: 20 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className="flex items-center justify-between bg-gradient-to-r from-white/10 to-transparent border border-white/5 rounded-xl px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                                <Armchair className="w-4 h-4 text-[#4a90d9]" />
                              </div>
                              <span className="text-[15px] font-bold text-white">
                                {seatId}
                              </span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-[15px] font-black text-white">
                                ${seat?.price}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.2, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => toggleSeat(seatId)}
                                className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:text-red-400 hover:bg-white/20 transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                              </motion.button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </motion.div>
                </LayoutGroup>

                {selectedSeats.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-6 text-white/30 border-2 border-dashed border-white/10 rounded-2xl"
                  >
                    <Armchair className="w-8 h-8 mb-2 opacity-50" />
                    <span className="text-[13px] font-semibold text-center px-4">
                      Please select {maxPassengers} seat{maxPassengers > 1 ? 's' : ''} from the map to continue
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Secure checkout notice */}
              <div className="flex justify-center mb-6">
                 <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Secure Checkout process</span>
                 </div>
              </div>

              {/* Total & Action */}
              <div className="flex flex-col gap-5">
                <div className="flex items-end justify-between px-2">
                  <span className="text-[15px] font-bold text-white/60">
                    Grand Total
                  </span>
                  <div className="text-right">
                    <p className="text-[12px] text-white/40 font-medium mb-1 line-through decoration-[#e94560]/50 decoration-2">
                      ${totalPrice + 12}
                    </p>
                    <motion.p 
                      key={totalPrice}
                      initial={{ scale: 1.5, opacity: 0, color: "#e94560" }}
                      animate={{ scale: 1, opacity: 1, color: "#ffffff" }}
                      className="text-[36px] font-black leading-none tracking-tight"
                    >
                      ${totalPrice}
                    </motion.p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleContinue}
                  disabled={selectedSeats.length === 0 || isConfirming}
                  className="w-full h-[60px] rounded-2xl bg-gradient-to-r from-[#e94560] to-[#c23152] text-white font-extrabold text-[16px] flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(233,69,96,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none relative overflow-hidden group/btn"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {isConfirming ? (
                      <motion.div
                         animate={{ rotate: 360 }}
                         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                         <CheckCircle2 className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <>
                        Proceed to Payment
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                  {!((selectedSeats.length === 0 || isConfirming)) && (
                    <motion.div 
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                  )}
                </motion.button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
