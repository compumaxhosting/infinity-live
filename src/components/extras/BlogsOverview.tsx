"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

export function BlogsOverview() {
  const [isOpen, setIsOpen] = useState(false);
  const isMounted = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );
  const pathname = usePathname();

  const plans = [
    {
      name: "Brownstone Stoop Restoration Cost in Brooklyn",
      path: "/blog/brownstone-stoop-restoration-cost-brooklyn",
    },
    {
      name: "How to Repair a Brownstone Facade: Common Problems, Restoration Methods and Expert Tips",
      path: "/blog/how-to-repair-brownstone-facade",
    },
    {
      name: "Who Does Masonry Facade Restoration and Waterproofing in New York?",
      path: "/blog/masonry-facade-restoration-waterproofing-nyc",
    },
    {
      name: "Brownstone Facade Repair in Brooklyn: 7 Warning Signs Your Building Needs Restoration",
      path: "/blog/brownstone-facade-repair-brooklyn-warning-signs",
    },
    {
      name: "How Much Does Brownstone Facade Restoration Cost in NYC? 2026 Guide",
      path: "/blog/how-much-does-brownstone-facade-restoration-cost-in-nyc",
    },
    {
      name: "How to Choose a Brownstone Restoration Contractor in NYC",
      path: "/blog/how-to-choose-brownstone-restoration-contractor-nyc",
    },
    {
      name: "Brownstone Facade Repair in Brooklyn, NYC: Common Problems and Expert Solutions",
      path: "/blog/brownstone-facade-repair-brooklyn-nyc",
    },
    {
      name: "Stucco Repair Brooklyn NY (2026): Complete Guide to Costs, Common Problems & Expert Solutions",
      path: "/blog/stucco-repair-brooklyn-ny-guide",
    },
    {
      name: "Complete Guide to Historical Landmark Restoration",
      path: "/blog/brownstone-facade-repair-waterproofing-manhattan-guide-2026",
    },
    {
      name: "Complete Guide to Historical Landmark Restoration",
      path: "/blog/the-complete-guide-to-historical-landmark-restoration-brooklyn-manhattan-queens-bronx",
    },
    {
      name: "Does Brownstone Restoration Increase Property Value",
      path: "/blog/brownstone-restoration-property-value-new-york-city",
    },
    {
      name: "Brick Pointing & Waterproofing for NYC Homes",
      path: "/blog/brick-pointing-waterproofing-nyc-homes",
    },
    {
      name: "Maintain Your Brownstone Building Year-Round",
      path: "/blog/maintaining-historical-landmark-brownstones",
    },
    {
      name: "Sustainable Upgrades for Historic Brownstone Properties in NYC",
      path: "/blog/sustainable-upgrades-historic-brownstones-nyc",
    },
    {
      name: "Benefits of Using CMU Blocks for Residential & Commercial Buildings",
      path: "/blog/benefits-of-using-cmu-blocks-for-residential-and-commercial-buildings",
    },
    {
      name: "What to Expect During a Brownstone Stoop Restoration Project in NYC",
      path: "/blog/brownstone-stoop-restoration-project-guide",
    },
    {
      name: "Brownstone Facade Restoration in NYC :Reviving Historic Buildings the Right Way",
      path: "/blog/nyc-brownstone-facade-repair",
    },
    {
      name: "What Are the Common Problems with Brownstones in NYC?",
      path: "/blog/nyc-brownstone-issues-and-repairs",
    },
    {
      name: "Top Mistakes to Avoid When Restoring a Historic Brownstone in New York City",
      path: "/blog/top-mistakes-to-avoid-when-restoring",
    },
    {
      name: "Brooklyn’s Affordable Brownstone Restoration Guide 2025-2026",
      path: "/blog/brooklyn-brownstone-repair-and-restoration",
    },
    {
      name: "How to Preserve Your Brownstone’s Historic Charm in NY | Expert Guide",
      path: "/blog/how-to-preserve-your-brownstones-historic-charm",
    },
    {
      name: "How to Restore a Historic Brownstone in Brooklyn | Expert Guide",
      path: "/blog/how-to-restore-a-historic-brownstone-in-brooklyn-without-losing-its-charm",
    },
    {
      name: "Brownstone Restoration Services in Brooklyn, Manhattan, Queens, and the Bronx, NY – 15% Off at Infinity Construction NYC",
      path: "/blog/brownstone-repair-nyc",
    },
    {
      name: "Signs Your Brownstone Needs Immediate Repair",
      path: "/blog/signs-your-brownstone-needs-immediate-repair",
    },
    {
      name: "Why Infinity Construction NYC Is Brooklyn’s Go-To Brownstone Renovation Expert",
      path: "/blog/why-infinity-construction-nyc-is-brooklyns-go-to-brownstone-renovation-expert",
    },
    {
      name: 'Brownstone "The inside scoop"',
      path: "/blog/brownstone-the-inside-scoop",
    },
    {
      name: "Brownstone Facade Repair Park Slope",
      path: "/blog/brownstone-facade-repair-park-slope",
    },
    {
      name: "How To Bring Back The Original Splendor Of Your Brownstone",
      path: "/blog/how-to-bring-back-the-original-splendor-of-your-brownstone",
    },
    {
      name: "Why Choose Professional Brownstone Restoration Services",
      path: "/blog/why-choose-professional-brownstone-restoration-services",
    },
    {
      name: "How to Hand Scrape a Floor",
      path: "/blog/how-to-hand-scrape-a-floor",
    },
    {
      name: "How to Repair Crumbling Bricks",
      path: "/blog/how-to-repair-crumbling-bricks",
    },
    {
      name: "Veneer Masonry Construction Process - Expert's Guide",
      path: "/blog/veneer-masonry-construction-process",
    },
    {
      name: "Waterproof Caulking and Restoration: Enhancing Structural Integrity and Aesthetic Appeal",
      path: "/blog/waterproof-caulking-and-restoration",
    },
    {
      name: "Composite Masonry: A Comprehensive Overview",
      path: "/blog/composite-masonry-comprehensive-overview",
    },

    {
      name: "Stone Masonry- Exclusive Guide",
      path: "/blog/stone-masonry-exclusive-guide",
    },
    {
      name: "How to Maintain and Repair Leaded Windows",
      path: "/blog/how-to-maintain-and-repair-leaded-windows",
    },
    {
      name: "Masonry Work: Types, Advantages, Challenges and Safety Tips",
      path: "/blog/masonry-work",
    },
    {
      name: "How to Repair a Brownstone Stoop - Expert&apos;s Guide!",
      path: "/blog/how-to-repair-a-brownstone-stoop",
    },
    {
      name: "What are Brownstone Houses and Why are They Popular in NYC",
      path: "/blog/what-are-brownstone-houses-and-why-are-they-popular-in-nyc",
    },
    {
      name: "Concrete Mix Design Calculation - Must Following Steps",
      path: "/blog/concrete-mix-design-calculation",
    },
    {
      name: "Masonry Work - An Exclusive Guide!",
      path: "/blog/masonry-work-exclusive-guide",
    },
    {
      name: "Fire Escape Painting - Ensure Your Safety",
      path: "/blog/fire-escape-painting",
    },
    {
      name: "DIY Roof Repair: A Comprehensive Guide",
      path: "/blog/diy-roof-repair",
    },
    {
      name: "Brick Pointing - An Extensive Guide",
      path: "/blog/brick-pointing",
    },
    {
      name: "How to Restore Brownstone Facade",
      path: "/blog/how-to-restore-brownstone-facade",
    },
  ];

  const buttonTopPosition = isMounted
    ? pathname === "/"
      ? "top-[155px]"
      : "top-[265px]"
    : "top-[155px]";

  if (!isMounted) return null;

  return (
    <>
      {!isOpen && (
        <button
          className={`fixed right-0 ${buttonTopPosition} mt-[65px] md:mt-0 md:top-[85px] lg:top-[120px] z-40 btn_hotline`}
          onClick={() => setIsOpen(true)}
        >
          <div className="pl-5 pr-2 py-3 bg-primary/80 border-gray-400 shadow-lg lg:shadow-xl hover:bg-primary text-white uppercase font-semibold rounded-l-3xl">
            SELECT BLOG
          </div>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed z-20 inset-0 bg-black/80 cursor-pointer"
              onClick={() => setIsOpen(false)}
            ></motion.div>

            <motion.div
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed w-[100vw] z-50 inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            >
              <div className="relative bg-white mt-20 md:mt-40 border border-gray-200 rounded-xl w-full max-w-3xl shadow-2xl px-8 py-10 transition-all duration-300 ease-in-out">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-gray-800" />
                </button>

                <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-4 md:mb-8">
                  SELECT BLOG
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6 max-h-[350px] overflow-y-auto pr-2">
                  {plans.map((plan, index) => (
                    <Link key={index} href={plan.path}>
                      <div
                        className="group p-1 min-h-12 md:min-h-[80px] flex items-center justify-center text-center rounded-lg bg-gray-300 hover:bg-primary shadow-sm hover:shadow-md transition-all"
                        onClick={() => setIsOpen(false)}
                      >
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-white leading-snug">
                          {plan.name}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
