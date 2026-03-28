"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { format, parse, addDays, subDays } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wifi,
  Plug,
  Coffee,
  Armchair,
  Bus as BusIcon,
  ChevronRight,
  ArrowRight
} from "lucide-react";

type SortOption = "cheapest" | "earliest" | "latest" | "fastest";

interface BusResult {
  id: string;
  operator: string;
  busType: string;
  departure: string;
  arrival: string;
  duration: string;
  from: string;
  to: string;
  fromAddress: string;
  toAddress: string;
  price: number;
  seatsAvailable: number;
  amenities: string[];
}

const generateBuses = (from: string, to: string): BusResult[] => [
  {
    id: "VB-1001",
    operator: "ViaBus Ultra",
    busType: "Motor Coach",
    departure: "12:00 PM",
    arrival: "01:10 PM",
    duration: "1h 10m",
    from, to,
    fromAddress: "Central Station, Platform 4",
    toAddress: "Hudson Yards, 11th Avenue",
    price: 20,
    seatsAvailable: 15,
    amenities: ["wifi", "charging", "seat"],
  },
  {
    id: "VB-1002",
    operator: "ViaBus Express",
    busType: "Motor Coach",
    departure: "02:30 PM",
    arrival: "03:45 PM",
    duration: "1h 15m",
    from, to,
    fromAddress: "Central Station, Platform 2",
    toAddress: "Hudson Yards, 11th Avenue",
    price: 35,
    seatsAvailable: 8,
    amenities: ["wifi", "charging"],
  },
  {
    id: "VB-1003",
    operator: "ViaBus Standard",
    busType: "Standard Coach",
    departure: "05:00 PM",
    arrival: "06:20 PM",
    duration: "1h 20m",
    from, to,
    fromAddress: "North Terminal, Gates B",
    toAddress: "Midtown Bus Terminal",
    price: 18,
    seatsAvailable: 25,
    amenities: ["charging"],
  },
  {
    id: "VB-1004",
    operator: "ViaBus Premier",
    busType: "Motor Coach",
    departure: "07:00 PM",
    arrival: "08:10 PM",
    duration: "1h 10m",
    from, to,
    fromAddress: "Central Station, Platform 4",
    toAddress: "Hudson Yards, 11th Avenue",
    price: 25,
    seatsAvailable: 5,
    amenities: ["wifi", "charging", "coffee", "seat"],
  },
  {
    id: "VB-1005",
    operator: "ViaBus Express",
    busType: "Standard Coach",
    departure: "10:30 PM",
    arrival: "11:45 PM",
    duration: "1h 15m",
    from, to,
    fromAddress: "South Hub, Bay 1",
    toAddress: "Downtown Crossing",
    price: 22,
    seatsAvailable: 15,
    amenities: ["wifi", "charging"],
  },
];

const amenityMap: Record<string, string> = {
  wifi: "WiFi",
  charging: "Power",
  coffee: "Snacks",
  seat: "Recline",
};

export function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from") || "Boston";
  const to = searchParams.get("to") || "New York";
  const dateStr = searchParams.get("date") || format(new Date(), "yyyy-MM-dd");
  const passengers = parseInt(searchParams.get("passengers") || "1");

  const [sortBy, setSortBy] = useState<SortOption>("cheapest");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => { setIsMounted(true); }, []);

  const travelDate = parse(dateStr, "yyyy-MM-dd", new Date());

  const dateCarousel = Array.from({ length: 5 }).map((_, i) => {
    const d = addDays(subDays(travelDate, 2), i);
    return {
      date: d,
      price: 18 + (i * 2),
      isToday: format(d, "yyyy-MM-dd") === dateStr
    };
  });

  const buses = useMemo(() => generateBuses(from, to), [from, to]);
  const filteredBuses = useMemo(() => {
    const result = [...buses];
    result.sort((a, b) => {
      switch (sortBy) {
        case "cheapest": return a.price - b.price;
        case "earliest": return a.departure.localeCompare(b.departure);
        case "latest": return b.departure.localeCompare(a.departure);
        case "fastest": return a.duration.localeCompare(b.duration);
        default: return 0;
      }
    });
    return result;
  }, [buses, sortBy]);

  const handleSelectBus = (bus: BusResult) => {
    const total = bus.price * passengers;
    const params = new URLSearchParams({
      busId: bus.id, from: bus.from, to: bus.to, date: dateStr,
      departure: bus.departure, arrival: bus.arrival,
      price: bus.price.toString(), operator: bus.operator,
      busType: bus.busType, passengers: passengers.toString(),
      seats: "Auto-Assigned", total: total.toString()
    });
    router.push(`/booking/confirm?${params.toString()}`);
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-white">
      {/* Date bar */}
      <div className="bg-zinc-50 border-b border-zinc-200 mt-16">
        <div className="max-w-[900px] mx-auto px-4 py-3">
          <div className="flex items-center gap-1 overflow-x-auto">
            {dateCarousel.map((item, i) => (
              <div
                key={i}
                className={`flex-1 min-w-[100px] text-center py-2 px-3 rounded-md cursor-pointer transition-colors text-[12px] ${
                  item.isToday
                    ? "bg-white border border-zinc-200 shadow-sm font-medium text-zinc-900"
                    : "text-zinc-500 hover:bg-white/60"
                }`}
              >
                <div>{format(item.date, "EEE, MMM d")}</div>
                <div className={item.isToday ? "text-cyan-600 font-medium" : "text-zinc-400"}>${item.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[900px] mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-6">
          <div>
            <h1 className="text-[22px] font-semibold text-zinc-900">
              {from} → {to}
            </h1>
            <p className="text-[13px] text-zinc-400 mt-1">
              {format(travelDate, "EEEE, MMMM d")} · {passengers} passenger{passengers > 1 ? "s" : ""} · {filteredBuses.length} results
            </p>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1 bg-zinc-100 rounded-md p-0.5">
            {(["cheapest", "earliest", "latest", "fastest"] as SortOption[]).map(opt => (
              <button
                key={opt}
                onClick={() => setSortBy(opt)}
                className={`px-3 py-1.5 text-[12px] rounded-md capitalize transition-colors ${
                  sortBy === opt
                    ? "bg-white text-zinc-900 font-medium shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredBuses.map((bus) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                key={bus.id}
                className="bg-white border border-zinc-200 rounded-lg p-5 hover:border-zinc-300 transition-colors"
              >
                {/* Top */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] text-zinc-500 font-medium bg-zinc-100 px-2 py-0.5 rounded">
                    Non Stop
                  </span>
                  <span className="text-[12px] text-zinc-400 flex items-center gap-1.5">
                    <BusIcon className="w-3.5 h-3.5" /> {bus.busType}
                  </span>
                </div>

                {/* Main row */}
                <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-6">
                  {/* Departure */}
                  <div className="md:w-[180px]">
                    <p className="text-[22px] font-semibold text-zinc-900 leading-none mb-1">{bus.departure}</p>
                    <p className="text-[13px] text-cyan-600">{bus.from}</p>
                    <p className="text-[12px] text-zinc-400 mt-0.5">{bus.fromAddress}</p>
                  </div>

                  {/* Duration */}
                  <div className="hidden md:flex flex-col items-center w-[100px]">
                    <span className="text-[11px] text-zinc-400 font-medium mb-1">{bus.duration}</span>
                    <div className="w-full h-px bg-zinc-200 relative">
                      <div className="absolute left-0 top-1/2 w-1.5 h-1.5 rounded-full bg-zinc-300 -translate-y-1/2" />
                      <div className="absolute right-0 top-1/2 w-1.5 h-1.5 rounded-full bg-zinc-300 -translate-y-1/2" />
                    </div>
                  </div>

                  {/* Arrival */}
                  <div className="md:w-[180px]">
                    <p className="text-[22px] font-semibold text-zinc-900 leading-none mb-1">{bus.arrival}</p>
                    <p className="text-[13px] text-cyan-600">{bus.to}</p>
                    <p className="text-[12px] text-zinc-400 mt-0.5">{bus.toAddress}</p>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Price & Book */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleSelectBus(bus)}
                      className="flex items-center gap-1.5 bg-zinc-900 text-white text-[13px] font-medium px-4 py-2.5 rounded-md hover:bg-zinc-800 transition-colors"
                    >
                      ${bus.price.toFixed(2)} <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-zinc-100">
                  {bus.amenities.map(am => (
                    <span key={am} className="text-[11px] text-zinc-400 bg-zinc-50 px-2 py-1 rounded">
                      {amenityMap[am] || am}
                    </span>
                  ))}
                  {bus.seatsAvailable <= 5 && (
                    <span className="text-[11px] text-amber-600 bg-amber-50 px-2 py-1 rounded ml-auto font-medium">
                      {bus.seatsAvailable} seats left
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
