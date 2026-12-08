// Sample LLM-generated Proposal + 360° VR Manifest
// In production, your LLM generates this exact JSON after parsing the client's PDF brief.

window.PROPOSAL_DATA = {
  meta: {
    proposalId: "MICE-GOA-2026-084",
    clientName: "ApexTech India Pvt. Ltd.",
    tripTitle: "Delhi → Goa Corporate Offsite",
    duration: "2 Nights / 3 Days",
    route: "DEL ✈ GOI (Return)",
    pax: 150,
    venue: "Grand Azura Beach Resort, South Goa (5★)",
    dates: "18 – 20 Dec 2026",
    currency: "INR"
  },
  costing: [
    { item: "Return Group Flights (DEL ↔ GOI, IndiGo Charter Block)", unit: "150 pax × ₹11,500", amount: 1725000 },
    { item: "5★ Beachfront Resort Stay (75 Twin Rooms × 2 Nights, MAP)", unit: "150 pax × ₹14,000", amount: 2100000 },
    { item: "Day 1 Poolside Sundowner (Cocktails, Grazing Table & Acoustic Duo)", unit: "150 pax × ₹2,800", amount: 420000 },
    { item: "Day 2 Conference Ballroom (150 Pax, LED Wall, AV, Tea/Lunch)", unit: "Full Day Package", amount: 550000 },
    { item: "Day 2 Beachfront Gala Dinner & Awards Night (Stage, DJ, Premium Bar)", unit: "150 pax × ₹4,500", amount: 675000 },
    { item: "AC Luxury Volvo Coaches & Airport Meet-and-Greet Transfers", unit: "4 Coaches × 3 Days", amount: 180000 }
  ],
  scenes: [
    {
      id: "day1_sundowner",
      dayLabel: "Day 1 · 5:30 PM",
      shortTitle: "Poolside Sunset Sundowner",
      fullTitle: "Arrival, Check-in & Poolside Welcome Sundowner",
      subtitle: "DEL → GOI morning flight, express resort check-in, followed by golden-hour cocktails by the infinity pool.",
      capacity: "150 Delegates · Open-Air Pool Deck",
      highlights: [
        "Express wristband check-in with chilled tender coconut welcome",
        "Infinity poolside cabanas reserved exclusively for ApexTech",
        "2-hour curated sunset bar + Goan tapas & live acoustic band"
      ],
      panorama: "assets/real_day1_sundowner.jpg",
      aiPanorama: "assets/day1_sundowner.jpg",
      initialView: { pitch: -4, yaw: 10, hfov: 105 },
      hotspots: [
        {
          pitch: -8,
          yaw: 15,
          type: "info",
          title: "Infinity Pool Welcome Deck",
          text: "Exclusive buyout from 5:30 PM – 8:30 PM with branded welcome arch, fairy lights, and poolside lounge seating for 150 delegates."
        },
        {
          pitch: -5,
          yaw: -45,
          type: "info",
          title: "Craft Cocktail & Tapas Bar",
          text: "Unlimited IMFL + signature Goa feni cocktails, live chaat & coastal seafood grill counters."
        },
        {
          pitch: -2,
          yaw: 75,
          type: "scene",
          title: "Next: Day 2 Conference Ballroom →",
          text: "Jump to Day 2 Morning Townhall setup",
          targetScene: "day2_conference"
        }
      ]
    },
    {
      id: "day2_conference",
      dayLabel: "Day 2 · 9:30 AM",
      shortTitle: "Grand Conference Ballroom",
      fullTitle: "Annual Leadership Townhall & Strategy Keynote",
      subtitle: "Pillarless 5-star ballroom configured in cluster/theater style with 24ft LED wall and dual-line array audio.",
      capacity: "150 Delegates · Pillarless Ballroom",
      highlights: [
        "24ft × 10ft P2.6 curved LED backdrop with custom ApexTech branding",
        "2 mid-session gourmet coffee breaks + international buffet lunch",
        "Dedicated green room, lapel mics, confidence monitors & live cameraman"
      ],
      panorama: "assets/real_day2_conference.jpg",
      aiPanorama: "assets/day2_conference.jpg",
      initialView: { pitch: -2, yaw: 0, hfov: 105 },
      hotspots: [
        {
          pitch: 2,
          yaw: 0,
          type: "info",
          title: "Main Keynote Stage & 24ft LED Wall",
          text: "Full HD P2.6 LED screen, lectern with gooseneck mics, stage wash lighting, and custom corporate branding."
        },
        {
          pitch: -12,
          yaw: -50,
          type: "info",
          title: "Delegate Seating (150 Pax)",
          text: "Ergonomic banquet chairs with writing pads, branded lanyards, mineral water, and mints at every seat."
        },
        {
          pitch: -4,
          yaw: 65,
          type: "scene",
          title: "Next: Day 2 Beachfront Gala Dinner →",
          text: "Step outside to the Evening Awards & Gala Night",
          targetScene: "day2_gala"
        }
      ]
    },
    {
      id: "day2_gala",
      dayLabel: "Day 2 · 7:30 PM",
      shortTitle: "Beachfront Awards & Gala",
      fullTitle: "Starlit Beachfront Awards Night & Gala Dinner",
      subtitle: "Private beachfront lawn & sand setup with round-table dining, awards stage, live band, and after-party DJ.",
      capacity: "150 Delegates · Private Beachfront",
      highlights: [
        "15 candlelit round tables (10 pax each) with white linens & floral centerpieces",
        "Awards stage with concert lighting, CO2 jets & live 5-piece band",
        "4-course gala buffet + live barbecue & premium open bar till midnight"
      ],
      panorama: "assets/real_day2_gala.jpg",
      aiPanorama: "assets/day2_gala.jpg",
      initialView: { pitch: -4, yaw: 5, hfov: 105 },
      hotspots: [
        {
          pitch: -10,
          yaw: -20,
          type: "info",
          title: "Candlelit Banquet Dining",
          text: "15 round tables dressed in crisp white linens, warm fairy-lit palms, and dedicated table butler service."
        },
        {
          pitch: 0,
          yaw: 25,
          type: "info",
          title: "Awards Stage & Live Entertainment",
          text: "Hosted corporate awards ceremony (8:00 PM) followed by live Bollywood/Retro band & DJ dance floor."
        },
        {
          pitch: -3,
          yaw: 95,
          type: "scene",
          title: "Next: Day 3 Sea-View Breakfast →",
          text: "Preview Day 3 Morning Terrace & Departure",
          targetScene: "day3_terrace"
        }
      ]
    },
    {
      id: "day3_terrace",
      dayLabel: "Day 3 · 8:30 AM",
      shortTitle: "Sea-View Breakfast & Departure",
      fullTitle: "Arabian Sea Breakfast Terrace, Leisure & Return",
      subtitle: "Relaxed coastal breakfast overlooking the ocean, optional beach volleyball / spa, noon checkout & flight back to Delhi.",
      capacity: "150 Delegates · Sea-Facing Deck",
      highlights: [
        "Lavish coastal & continental breakfast buffet overlooking the Arabian Sea",
        "Optional morning team ice-breakers on the beach or resort spa voucher",
        "12:00 PM express checkout → Luxury coaches to GOI → Evening arrival in Delhi"
      ],
      panorama: "assets/real_day3_terrace.jpg",
      aiPanorama: "assets/day3_terrace.jpg",
      initialView: { pitch: -4, yaw: 0, hfov: 105 },
      hotspots: [
        {
          pitch: -6,
          yaw: -15,
          type: "info",
          title: "Oceanfront Breakfast Spread",
          text: "Live egg & dosa counters, fresh tropical juices, artisanal bakery, and filter coffee overlooking the sea."
        },
        {
          pitch: -2,
          yaw: 55,
          type: "info",
          title: "Smooth Return Logistics",
          text: "Luggage tag pickup from rooms at 11:30 AM, 4 AC Volvo coaches depart 1:00 PM for Dabolim/Mopa Airport."
        },
        {
          pitch: -4,
          yaw: -85,
          type: "scene",
          title: "Replay Tour: Day 1 Sundowner ↺",
          text: "Jump back to Day 1 Poolside Welcome",
          targetScene: "day1_sundowner"
        }
      ]
    }
  ]
};
