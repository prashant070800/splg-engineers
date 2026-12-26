/**
 * Complete content & local asset manifest for SPLG Engineers (https://splgengineers.com).
 * All images are stored locally inside /public/images/ with zero external hotlinking.
 * All copy is extracted from the live pages and cleaned for maintainability.
 */

// Form delivery config (set via Vite env vars or GitHub Actions repository variables).
// Primary: Web3Forms (https://web3forms.com). Optional fallback: custom endpoint (e.g. Formspree).
export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';
export const CONTACT_FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

export const SITE_ASSETS = {
  "favicon": "/images/1771308294-5616-favicon.png",
  "logoDark": "/images/1771308294-9583-logo-2.png",
  "logoLight": "/images/1771308379-6089-logo-7-light.png",
  "aboutBanner": null,
  "aboutSide": "/images/1771317629-2567-s1.jpg",
  "statsBg": "/images/bg-2.jpg",
  "acceptBadge": "/images/accept.png",
  "mission": "/images/1771234792-5972-pic1.jpg",
  "whyUs": "/images/1771234908-2028-pic2.jpg",
  "quality": "/images/1771235112-9782-pic3.jpg"
};

export const COMPANY_INFO = {
  name: 'SPLG Engineers',
  tagline: 'Marine & Hydraulic Engineering Services',
  domain: 'https://splgengineers.com',
  sinceYear: '2016',
  contactPerson: 'Mr. HEMANT MALL',
  phoneDisplay: '+91-7303132219',
  phoneHref: '+917303132219',
  whatsappHref:
    'https://api.whatsapp.com/send?phone=917303132219&text=Hi%2C%20I%20Got%20Your%20Number%20From%20Website',
  emails: ['splg@splgengineers.com', 'splgengineers@gmail.com'],
  address:
    'Kolsa Bunder, 276/16/10, Reay Rd, Darukhana, Mazgaon, Mumbai, Maharashtra 400010',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d18727.388131676988!2d72.85031200000002!3d18.976093!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce4cd859adc9%3A0x7a25b1f07e1eadf6!2sSPLG%20ENGINEERS!5e1!3m2!1sen!2sin!4v1771310227090!5m2!1sen!2sin',
  gstLabel: 'GST: Number',
  gstValue: '14162441654',
  certLabel: 'Certified Company',
  certValue: 'ISO 9001-2020',
  servicePorts: ['UAE', 'INDIA', 'SINGAPORE', 'EGYPT', 'OMAN'],
  socials: [
    { name: 'X / Twitter', href: '#contact' },
    { name: 'Facebook', href: '#contact' },
    { name: 'Instagram', href: '#contact' },
    { name: 'Threads', href: '#contact' },
    { name: 'YouTube', href: '#contact' },
  ],
};

export const HERO_SLIDES = [
  {
    "title": "Hydraulic & Marine Engineering Services",
    "subtitle": "We provide expert hydraulic riding squad services (Seaman Book holders) for dry dock and onboard repairs worldwide.",
    "image": "/images/1771310586-6645-1.jpg",
    "kicker": "Welcome to SPLG Engineers"
  },
  {
    "title": "Steering Gear System",
    "subtitle": "Complete dry dock servicing including ram seal renewal, hydraulic pumps, valve blocks overhauling & system testing.",
    "image": "/images/1771310611-6819-1.jpg",
    "kicker": "Welcome to SPLG Engineers"
  }
];

export const CATEGORIES = [
  {
    "slug": "automation-work",
    "name": "Automation work",
    "image": "/images/1771312222-8271-whatsapp-image-2026-02-17-at-12-38-19-pm.jpeg",
    "productSlugs": [
      "valve-remote-control-system",
      "tank-radar-gauging-system",
      "ballast-water-draft-gauging-system",
      "ig-and-boilers-control-system",
      "main-engine-safety-system-governer-control-and-telegraph"
    ]
  },
  {
    "slug": "hydraulics-work",
    "name": "Hydraulics Work",
    "image": "/images/1771313324-4624-whatsapp-image-2026-02-17-at-12-38-31-pm.jpeg",
    "productSlugs": []
  },
  {
    "slug": "mechanical-work",
    "name": "Mechanical Work",
    "image": "/images/1771313367-9945-whatsapp-image-2026-02-17-at-12-41-56-pm.jpeg",
    "productSlugs": [
      "gate-valves",
      "hydraulic-pump-overhauling",
      "ac-and-its-controls",
      "main-engine-overhauls",
      "hydraulic-actuators",
      "turbo-charger-overhauling-nd-servicing",
      "hydraulic-winch-overhauling-and-test",
      "cranes-hydraulic-and-eloctronic-control-repair-and-inspection-services"
    ]
  },
  {
    "slug": "fabrication-work",
    "name": "Fabrication Work",
    "image": "/images/1771314216-6420-whatsapp-image-2026-02-17-at-12-46-27-pm-1.jpeg",
    "productSlugs": []
  }
];

export const ABOUT_PARAGRAPHS = [
  'Hydraulic sailing Squad with Seaman book. Steering Gear System - Complete Dry dock Service of system including Cylinder Ram Seals renewal, Main Hydraulic Pumps & complete Valve blocks overhauling. Deck Cranes (Hose Handling & Provision Cranes) - Hoses renewal, Counterbalance Valves overhauling, Slew, Hoist & Jib units servicing, Luffing Cylinder Seal renewal & troubleshooting, Hoisting, Slewing & Luffing limit settings as per makers manual, Encoder Calibrations, Rocking test. VRCS - Complete retrofit works, Overhauling of Hydraulic Actuators (Brand - Damcos, Nakakita), Solenoid Valves, Valve opening indicators & HPU Units. Anchor Windlass & Mooring Winches - Repair of Main Gear box, Overhauling & testing of Windlass Hydro-motors (Piston type & Vane type), Renewal of Windlass brass bushes, brake band liners, Renewal of Front & rear Hydro-motor Shaft seals. ME Alpha Lubricator Dry dock Services with Spares.',
  'ME Units Decarbs & Liner Replacements for Vessels at Ports & Anchorages in UAE, INDIA, SINGAPORE, EGYPT, OMAN.',
];

export const STATS = [
  { value: 500, suffix: '', label: 'Projects Completed' },
  { value: 25, suffix: '', label: 'Skilled Engineers' },
  { value: 500, suffix: '', label: 'Satisfied Clients' },
  { value: 13, suffix: '', label: 'Years of Experience' },
];

export const CORE_STRENGTHS = [
  {
    id: 'mission',
    title: 'Mission',
    image: '/images/1771234792-5972-pic1.jpg',
    description:
      'Our mission is to deliver reliable, safe, and cost-effective Marine & Hydraulic Engineering solutions. We specialize in dry dock services, steering gear overhauling, deck machinery repairs, and main engine auxiliary support. Through technical expertise, fast mobilization, and quality workmanship, we aim to minimize vessel downtime and ensure smooth marine operations worldwide.',
  },
  {
    id: 'why-us',
    title: 'Why Us ?',
    image: '/images/1771234908-2028-pic2.jpg',
    description:
      'We provide expert dry dock support, hydraulic system troubleshooting, VRCS retrofitting, and deck crane & windlass overhauling. Our experienced marine engineers ensure safety compliance, precision workmanship, and on-time project delivery. With global port support and customer-focused service, we are a trusted partner for ship owners and fleet managers.',
  },
  {
    id: 'quality-policy',
    title: 'Quality Policy',
    image: '/images/1771235112-9782-pic3.jpg',
    description:
      'We are committed to maintaining the highest standards of quality in all marine engineering services. Our processes follow maker’s manuals, class requirements, and strict safety regulations. Through skilled technicians, genuine spare parts, and detailed testing procedures, we ensure reliable performance, long-term durability, and complete customer satisfaction.',
  },
];

export const PRODUCTS = [
  {
    "slug": "ac-and-its-controls",
    "title": "AC And ITS Controls",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771314448-1041-whatsapp-image-2026-02-17-at-12-49-37-pm.jpeg",
      "/images/1771314448-9287-whatsapp-image-2026-02-17-at-12-49-37-pm-4.jpeg",
      "/images/1771314448-6118-whatsapp-image-2026-02-17-at-12-49-37-pm-3.jpeg",
      "/images/1771314448-7048-whatsapp-image-2026-02-17-at-12-49-37-pm-2.jpeg",
      "/images/1771314448-3554-whatsapp-image-2026-02-17-at-12-49-37-pm-1.jpeg"
    ],
    "summary": "AC Plant Servicing & Overhauling",
    "blocks": [
      {
        "type": "p",
        "text": "AC Plant Servicing & Overhauling"
      },
      {
        "type": "p",
        "text": "We specialize in the maintenance of high-capacity marine chillers and direct expansion (DX) systems from leading brands like Carrier, Daikin, and Sabroe."
      },
      {
        "type": "list",
        "items": [
          "Compressor Overhauling: Complete teardown and rebuild of reciprocating and screw compressors, including replacement of pistons, liners, and shaft seals.",
          "Condenser & Evaporator Maintenance: Chemical descaling of seawater-cooled condensers to restore heat transfer efficiency, and cleaning of evaporator coils to improve airflow.",
          "Leak Detection & Gas Recharging: High-sensitivity F-gas leak testing and vacuuming/recharging of refrigerants (R134a, R404a, etc.) to ensure a closed, efficient circuit.",
          "Air Handling Unit (AHU) Care: Servicing of centrifugal blowers, replacement of marine particulate filters, and disinfecting ductwork to ensure air quality."
        ]
      }
    ]
  },
  {
    "slug": "ballast-water-draft-gauging-system",
    "title": "Ballast Water Draft Gauging System",
    "categorySlug": "automation-work",
    "images": [
      "/images/1771314264-4183-whatsapp-image-2026-02-17-at-12-46-27-pm-1.jpeg",
      "/images/1771314264-7539-whatsapp-image-2026-02-17-at-12-46-27-pm.jpeg"
    ],
    "summary": "Our services ensure accurate measurement and calibration of ballast water, draft, and fuel systems to maintain vessel stability and compliance.",
    "blocks": [
      {
        "type": "p",
        "text": "Our services ensure accurate measurement and calibration of ballast water, draft, and fuel systems to maintain vessel stability and compliance."
      },
      {
        "type": "p",
        "text": "Cargo Tank Radar Servicing"
      },
      {
        "type": "p",
        "text": "We specialize in non-contact radar level measurement systems (e.g., Saab/Emerson Rosemount, Kongsberg) to ensure safe and accurate cargo loading."
      }
    ]
  },
  {
    "slug": "cranes-hydraulic-and-eloctronic-control-repair-and-inspection-services",
    "title": "Cranes Hydraulic and Electronic Control Repair and Inspection Services",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771315146-3513-whatsapp-image-2026-02-17-at-12-53-27-pm-2.jpeg",
      "/images/1771315146-4670-whatsapp-image-2026-02-17-at-12-53-27-pm-1.jpeg",
      "/images/1771315146-6078-whatsapp-image-2026-02-17-at-12-53-27-pm.jpeg"
    ],
    "summary": "Mechanical & Hydraulic Overhauling",
    "blocks": [
      {
        "type": "p",
        "text": "Mechanical & Hydraulic Overhauling"
      },
      {
        "type": "list",
        "items": [
          "Hydraulic Pump & Motor Reconditioning: Expert overhauling of axial piston pumps and motors with a focus on restoring 0–100% flow accuracy and system pressure.",
          "Cylinder & Luffing Services: Repairing and resealing of luffing, folding, and telescopic cylinders, including rectification of internal leakages and piston rod re-chroming.",
          "Winch & Slewing Gearbox Maintenance: Complete teardown of slewing and hoisting gearboxes to replace worn pivot bearings, oil seals, and brake linings.",
          "Mechanical Integrity: Inspection and repair of crane jibs, sheave blocks, and hook blocks to ensure structural safety."
        ]
      }
    ]
  },
  {
    "slug": "gate-valves",
    "title": "Gate Valves",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771313643-9264-whatsapp-image-2026-02-17-at-12-41-56-pm.jpeg",
      "/images/1771313693-7769-whatsapp-image-2026-02-17-at-12-42-53-pm-1.jpeg",
      "/images/1771313693-5753-whatsapp-image-2026-02-17-at-12-42-53-pm.jpeg",
      "/images/1771313693-6314-whatsapp-image-2026-02-17-at-12-41-56-pm-1.jpeg"
    ],
    "summary": "Dredge Gate Valve Overhauling",
    "blocks": [
      {
        "type": "p",
        "text": "Dredge Gate Valve Overhauling"
      },
      {
        "type": "p",
        "text": "We provide specialized maintenance and repair for hydraulically controlled dredge gate valves used in suction and discharge pipelines."
      },
      {
        "type": "list",
        "items": [
          "Body & Seat Restoration: Detailed inspection for cracks and cavitation in the valve body, followed by lapping of mating faces to achieve a 100% tight seal.",
          "Gate & Stem Servicing: Checking valve stem straightness and replacing worn gate seals, gaskets, and graphene-reinforced packings.",
          "Hydraulic Actuator Calibration: Overhauling the hydraulic cylinders that drive the gate, ensuring smooth operation and precise position signaling."
        ]
      }
    ]
  },
  {
    "slug": "hydraulic-actuators",
    "title": "Hydraulic Actuators",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771314640-9123-whatsapp-image-2026-02-17-at-12-50-46-pm-4.jpeg",
      "/images/1771314640-5521-whatsapp-image-2026-02-17-at-12-50-46-pm-1.jpeg",
      "/images/1771314640-4758-whatsapp-image-2026-02-17-at-12-50-46-pm-2.jpeg",
      "/images/1771314640-8929-whatsapp-image-2026-02-17-at-12-50-46-pm-3.jpeg",
      "/images/1771314640-9058-whatsapp-image-2026-02-17-at-12-50-46-pm-5.jpeg",
      "/images/1771314640-6432-whatsapp-image-2026-02-17-at-12-50-46-pm-6.jpeg",
      "/images/1771314640-8844-whatsapp-image-2026-02-17-at-12-50-46-pm.jpeg"
    ],
    "summary": "Our Hydraulic Actuator Servicing and Overhauling services are designed to ensure the total reliability of critical valve operations within ballast and...",
    "blocks": [
      {
        "type": "p",
        "text": "Our Hydraulic Actuator Servicing and Overhauling services are designed to ensure the total reliability of critical valve operations within ballast and cargo tanks. Given the harsh, corrosive underwater environments of these tanks, we focus on restoring actuators to \"as-new\" performance to prevent leaks and operational failures."
      }
    ]
  },
  {
    "slug": "hydraulic-pump-overhauling",
    "title": "Hydraulic Pump Overhauling",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771313908-6246-whatsapp-image-2026-02-17-at-12-44-37-pm.jpeg",
      "/images/1771313932-1859-whatsapp-image-2026-02-17-at-12-44-37-pm-5.jpeg",
      "/images/1771313932-1700-whatsapp-image-2026-02-17-at-12-44-37-pm-4.jpeg",
      "/images/1771313932-9831-whatsapp-image-2026-02-17-at-12-44-37-pm-3.jpeg",
      "/images/1771313932-5084-whatsapp-image-2026-02-17-at-12-44-37-pm-2.jpeg",
      "/images/1771313932-6505-whatsapp-image-2026-02-17-at-12-44-37-pm-1.jpeg"
    ],
    "summary": "Our Hydraulic Pump Overhauling services are designed to restore the efficiency and pressure-generating capacity of your ship's most vital power...",
    "blocks": [
      {
        "type": "p",
        "text": "Our Hydraulic Pump Overhauling services are designed to restore the efficiency and pressure-generating capacity of your ship's most vital power components. We provide complete reconditioning for axial piston, vane, and gear pumps used in steering gear, deck machinery, and cargo handling systems."
      },
      {
        "type": "p",
        "text": "Our Overhaul & Reconditioning Process"
      },
      {
        "type": "p",
        "text": "We follow a strict dismantling and detailed assessment protocol to return every unit to an \"As New\" condition."
      }
    ]
  },
  {
    "slug": "hydraulic-winch-overhauling-and-test",
    "title": "Hydraulic Winch Overhauling and Test",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771315089-9623-whatsapp-image-2026-02-17-at-12-52-40-pm-1.jpeg",
      "/images/1771315089-1591-whatsapp-image-2026-02-17-at-12-52-40-pm-3.jpeg",
      "/images/1771315089-3532-whatsapp-image-2026-02-17-at-12-52-40-pm-2.jpeg",
      "/images/1771315089-9547-whatsapp-image-2026-02-17-at-12-52-40-pm.jpeg"
    ],
    "summary": "Comprehensive Overhaul & Repair Services",
    "blocks": [
      {
        "type": "p",
        "text": "Comprehensive Overhaul & Repair Services"
      },
      {
        "type": "p",
        "text": "We specialize in the complete reconditioning of deck machinery from leading manufacturers like MacGregor, Rolls-Royce (Kongsberg), Hatlapa, and Fukushima."
      },
      {
        "type": "list",
        "items": [
          "Hydraulic Motor & Pump Rebuild: Complete teardown and reconditioning of high-pressure axial piston or vane motors, including replacement of cylinder blocks, valve plates, and high-pressure seals.",
          "Brake System Restoration: Inspection and renewal of brake linings, resurfacing of brake drums, and overhauling of hydraulic brake cylinders to ensure fail-safe holding capacity.",
          "Gearbox & Drive Train Maintenance: Dismantling of planetary or spur gearboxes to inspect for gear pitting or tooth wear, followed by bearing replacement and lubrication system flushing.",
          "Clutch & Band Brake Servicing: Overhauling of manual and hydraulic clutch mechanisms to ensure positive engagement and smooth disengagement under load.",
          "Shaft & Bushing Renewal: Precision machining or replacement of main shafts and bronze bushings to eliminate excessive play and vibration."
        ]
      }
    ]
  },
  {
    "slug": "ig-and-boilers-control-system",
    "title": "IG And Boilers Control System",
    "categorySlug": "automation-work",
    "images": [
      "/images/1771314365-5194-whatsapp-image-2026-02-17-at-12-48-05-pm-4.jpeg",
      "/images/1771314365-3713-whatsapp-image-2026-02-17-at-12-48-05-pm-1.jpeg",
      "/images/1771314365-7617-whatsapp-image-2026-02-17-at-12-48-05-pm-2.jpeg",
      "/images/1771314365-1947-whatsapp-image-2026-02-17-at-12-48-05-pm-3.jpeg",
      "/images/1771314365-2305-whatsapp-image-2026-02-17-at-12-48-05-pm-5.jpeg",
      "/images/1771314365-7628-whatsapp-image-2026-02-17-at-12-48-05-pm-6.jpeg",
      "/images/1771314365-2585-whatsapp-image-2026-02-17-at-12-48-05-pm.jpeg"
    ],
    "summary": "Inert Gas (IG) System Services",
    "blocks": [
      {
        "type": "p",
        "text": "Inert Gas (IG) System Services"
      },
      {
        "type": "p",
        "text": "We ensure your IG system maintains an oxygen-depleted environment to prevent explosions during cargo operations."
      },
      {
        "type": "list",
        "items": [
          "Oxygen Analyzer Calibration: Precise calibration of O₂ sensors and transmitters to ensure readings remain below the critical 8% threshold.",
          "Deck Seal & Scrubber Maintenance: Overhauling deck water seals and scrubber towers to ensure gas cooling and removal of sulfur/soot.",
          "Safety Interlock Testing: Troubleshooting and testing alarms and trips, including high gas temperature, low water pressure, and high scrubber level shutdowns.",
          "IGG Furnace Control: Repairing the automated control logic for burner start-up, gas-freeing modes, and pressure regulation."
        ]
      }
    ]
  },
  {
    "slug": "main-engine-overhauls",
    "title": "Main Engine Overhauls",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771314517-6742-whatsapp-image-2026-02-17-at-12-50-05-pm.jpeg",
      "/images/1771314517-9639-whatsapp-image-2026-02-17-at-12-50-05-pm-1.jpeg"
    ],
    "summary": "Main Engine Services (Two-Stroke & Four-Stroke)",
    "blocks": [
      {
        "type": "p",
        "text": "Main Engine Services (Two-Stroke & Four-Stroke)"
      },
      {
        "type": "p",
        "text": "We specialize in the meticulous disassembly and restoration of large-bore propulsion engines (MAN B&W, W&auml;rtsil&auml;, Sulzer)."
      },
      {
        "type": "list",
        "items": [
          "Cylinder Unit Overhaul: Removal and cleaning of pistons, replacement of piston rings, and honing of cylinder liners to restore compression.",
          "Bearings & Crankshafts: Inspection and calibration of main bearings, big-end bearings, and thrust bearings, including crankshaft deflection measurements.",
          "Fuel Injection System: Overhauling fuel pumps, injectors, and timing gears to ensure optimal atomization and compliance with IMO Tier III emission standards.",
          "Turbocharger Maintenance: Full stripping, balancing of rotors, and cleaning of turbine blades and compressor wheels for maximum boost efficiency."
        ]
      }
    ]
  },
  {
    "slug": "main-engine-safety-system-governer-control-and-telegraph",
    "title": "Main Engine Safety System, Governor Control and Telegraph",
    "categorySlug": "automation-work",
    "images": [
      "/images/1771314718-6920-whatsapp-image-2026-02-17-at-12-51-31-pm-2.jpeg",
      "/images/1771314718-5256-whatsapp-image-2026-02-17-at-12-51-31-pm-1.jpeg",
      "/images/1771314718-7133-whatsapp-image-2026-02-17-at-12-51-31-pm-3.jpeg",
      "/images/1771314718-5822-whatsapp-image-2026-02-17-at-12-51-31-pm-4.jpeg",
      "/images/1771314718-5589-whatsapp-image-2026-02-17-at-12-51-31-pm-5.jpeg",
      "/images/1771314718-1709-whatsapp-image-2026-02-17-at-12-51-31-pm-6.jpeg",
      "/images/1771314718-9504-whatsapp-image-2026-02-17-at-12-51-31-pm.jpeg"
    ],
    "summary": "Specialized Troubleshooting & Technical Services",
    "blocks": [
      {
        "type": "p",
        "text": "Specialized Troubleshooting & Technical Services"
      },
      {
        "type": "p",
        "text": "We provide expert diagnostic and repair services for the critical control systems that ensure the propulsion and maneuverability of your fleet. Our engineers specialize in restoring system integrity to prevent costly downtime and ensure safe navigation."
      }
    ]
  },
  {
    "slug": "tank-radar-gauging-system",
    "title": "Tank Radar Gauging System",
    "categorySlug": "automation-work",
    "images": [
      "/images/1771314118-7295-whatsapp-image-2026-02-17-at-12-45-56-pm.jpeg",
      "/images/1771314126-5132-whatsapp-image-2026-02-17-at-12-45-56-pm-2.jpeg",
      "/images/1771314126-5310-whatsapp-image-2026-02-17-at-12-45-56-pm-1.jpeg"
    ],
    "summary": "Our services ensure accurate measurement and calibration of ballast water, draft, and fuel systems to maintain vessel stability and compliance.",
    "blocks": [
      {
        "type": "p",
        "text": "Our services ensure accurate measurement and calibration of ballast water, draft, and fuel systems to maintain vessel stability and compliance."
      },
      {
        "type": "p",
        "text": "Cargo Tank Radar Servicing"
      },
      {
        "type": "p",
        "text": "We specialize in non-contact radar level measurement systems (e.g., Saab/Emerson Rosemount, Kongsberg) to ensure safe and accurate cargo loading."
      }
    ]
  },
  {
    "slug": "turbo-charger-overhauling-nd-servicing",
    "title": "Turbo Charger Overhauling and Servicing",
    "categorySlug": "mechanical-work",
    "images": [
      "/images/1771314940-7757-whatsapp-image-2026-02-17-at-12-52-08-pm-2.jpeg",
      "/images/1771314940-4994-whatsapp-image-2026-02-17-at-12-52-08-pm-1.jpeg",
      "/images/1771314940-7855-whatsapp-image-2026-02-17-at-12-52-08-pm-3.jpeg",
      "/images/1771314940-6944-whatsapp-image-2026-02-17-at-12-52-08-pm-4.jpeg",
      "/images/1771314940-1544-whatsapp-image-2026-02-17-at-12-52-08-pm-5.jpeg",
      "/images/1771314940-4784-whatsapp-image-2026-02-17-at-12-52-08-pm.jpeg"
    ],
    "summary": "Core Overhaul & Reconditioning Services",
    "blocks": [
      {
        "type": "p",
        "text": "Core Overhaul & Reconditioning Services"
      },
      {
        "type": "p",
        "text": "We provide \"turnkey\" maintenance solutions that can be executed in our state-of-the-art workshops or by riding squads while the vessel is underway to minimize downtime."
      },
      {
        "type": "list",
        "items": [
          "Precision Dismantling & Cleaning: Full disassembly of turbine and compressor housings followed by ultrasonic cleaning or glass bead blasting to remove hardened carbon deposits and grime.",
          "Dynamic Balancing: Every rotor assembly undergoes dynamic balancing on specialized machines to eliminate vibrations that cause premature bearing failure.",
          "Component Reconditioning: Specialized repair of turbine blades, shaft metalizing, and precision machining to restore original OEM tolerances.",
          "Soft Goods & Bearing Renewal: Replacement of all bearings, oil slingers, sealing bushes, and gaskets as part of standard 12,000-hour or planned maintenance cycles."
        ]
      }
    ]
  },
  {
    "slug": "valve-remote-control-system",
    "title": "Valve Remote Control System",
    "categorySlug": "automation-work",
    "images": [
      "/images/1771313540-1991-whatsapp-image-2026-02-17-at-12-38-19-pm.jpeg",
      "/images/1771313553-2294-whatsapp-image-2026-02-17-at-12-38-01-pm.jpeg",
      "/images/1771313556-8071-whatsapp-image-2026-02-17-at-12-38-37-pm.jpeg",
      "/images/1771313560-4676-whatsapp-image-2026-02-17-at-12-38-31-pm.jpeg"
    ],
    "summary": "We provide servicing for Valve Remote Control (VRC) systems. These services deliver centralized, high-precision management of fluid handling for both...",
    "blocks": [
      {
        "type": "p",
        "text": "We provide servicing for Valve Remote Control (VRC) systems. These services deliver centralized, high-precision management of fluid handling for both tankers and bulk carriers. By integrating advanced actuation with real-time monitoring, we help vessel operators enhance safety, reduce manual labor, and ensure strict compliance with international maritime standards."
      }
    ]
  }
];

export const GALLERY_IMAGES = [
  {
    "id": "gal-1",
    "image": "/images/1771327838-5992-pic4.jpg",
    "title": "SPLG Engineers Project 1"
  },
  {
    "id": "gal-2",
    "image": "/images/1771327842-7579-pic6.jpg",
    "title": "SPLG Engineers Project 2"
  },
  {
    "id": "gal-3",
    "image": "/images/1771327845-1960-pic7.jpg",
    "title": "SPLG Engineers Project 3"
  },
  {
    "id": "gal-4",
    "image": "/images/1771327849-5656-pic8.jpg",
    "title": "SPLG Engineers Project 4"
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Mohan Sharma',
    rating: 5,
    quote:
      'Outstanding dry dock and hydraulic repair support. Their team completed our steering gear and actuator overhauling with precision, safety, and on-time delivery.',
  },
  {
    id: 't2',
    name: 'Amit Sharma',
    rating: 5,
    quote:
      'Professional deck crane, windlass, and mooring winch repair services. Their marine engineers ensured smooth operation and full compliance with class standards.',
  },
  {
    id: 't3',
    name: 'Vikash Bhardwaj',
    rating: 5,
    quote:
      'Reliable VRCS retrofitting and hydraulic system troubleshooting. Quick mobilization during port stay helped us avoid costly downtime.',
  },
];

export const BLOGS = [
  {
    "slug": "complete-steering-gear-and-hydraulic-system-overhauling",
    "title": "Complete Steering Gear & Hydraulic System Overhauling",
    "date": "2025-12-25",
    "author": "Admin",
    "image": "/images/1771331487-6586-thum1.jpg",
    "excerpt": "Dry dock steering gear overhauling covering cylinder ram seal renewal, hydraulic pumps, valve blocks, oil flushing, and class rudder timing tests.",
    "blocks": [
      {
        "type": "p",
        "text": "A vessel's steering gear is a critical SOLAS safety system. Proactive dry dock servicing eliminates unexpected rudder failures, reduces off-hire risk, and keeps the vessel compliant with classification society requirements."
      },
      {
        "type": "p",
        "text": "SPLG Engineers executes end-to-end steering gear overhauls including dismantling and renewal of cylinder ram seals, axial piston and vane main hydraulic pump servicing, complete valve block lapping, hydraulic oil flushing, and cleanliness verification."
      },
      {
        "type": "list",
        "items": [
          "Cylinder ram seal renewal and piston rod inspection per maker manual.",
          "Main hydraulic pump and relief/bypass valve block overhauling.",
          "Emergency hard-over to hard-over rudder timing and leakage testing.",
          "Seaman Book riding squad support across India, UAE, Singapore, Egypt, and Oman."
        ]
      }
    ]
  },
  {
    "slug": "deck-cranes-windlass-and-mooring-winches-repair-solutions",
    "title": "Deck Cranes, Windlass & Mooring Winches Repair Solutions",
    "date": "2025-12-27",
    "author": "Admin",
    "image": "/images/1771331526-5810-thum1.jpg",
    "excerpt": "Onboard deck crane, anchor windlass, and mooring winch repairs including hoses, counterbalance valves, hydro-motors, brake liners, and rocking tests.",
    "blocks": [
      {
        "type": "p",
        "text": "Exposed deck machinery operates under harsh saltwater corrosion and heavy shock loads. Scheduled overhauling of hose handling cranes, provision cranes, anchor windlasses, and mooring winches protects crew safety and cargo turnaround schedules."
      },
      {
        "type": "p",
        "text": "Our hydraulic squads service slew, hoist, and jib drive assemblies, renew high-pressure hoses and luffing cylinder seals, and overhaul main gearboxes and piston/vane hydro-motors both at berth and in dry dock."
      },
      {
        "type": "list",
        "items": [
          "Counterbalance valve overhauling and hoisting/slewing/luffing limit settings.",
          "Encoder calibration, bearing wear checks, and final crane rocking tests.",
          "Renewal of windlass brass bushes, brake band liners, and hydro-motor shaft seals.",
          "Brake holding capacity verification and load testing per maker specifications."
        ]
      }
    ]
  },
  {
    "slug": "me-alpha-lubricator-pneumatic-maneuvering-and-decarb-services",
    "title": "ME Alpha Lubricator, Pneumatic Maneuvering & Decarb Services",
    "date": "2026-02-25",
    "author": "Admin",
    "image": "/images/1771331632-2938-thum1.jpg",
    "excerpt": "Main engine Alpha Lubricator dry dock servicing, pneumatic maneuvering valve troubleshooting, unit decarbonization, and cylinder liner replacements.",
    "blocks": [
      {
        "type": "p",
        "text": "Accurate cylinder oil dosing and clean scavenging spaces directly extend piston ring life, minimize cylinder liner wear, and maintain main engine fuel efficiency during long ocean passages."
      },
      {
        "type": "p",
        "text": "SPLG Engineers provides ME Alpha Lubricator dry dock servicing with certified spares alongside pneumatic maneuvering control troubleshooting, governor tuning, and emergency unit decarbs at ports and anchorages."
      },
      {
        "type": "list",
        "items": [
          "ME Alpha Lubricator servicing, accumulator checks, and feedback signal calibration.",
          "Main engine unit decarbonization and cylinder liner replacements at anchorage.",
          "Pneumatic maneuvering valve block overhaul and air-leak troubleshooting.",
          "Rapid Seaman Book mobilization coordinated with vessel ETA."
        ]
      }
    ]
  },
  {
    "slug": "vrcs-retrofit-and-hydraulic-actuator-overhauling-services",
    "title": "VRCS Retrofit & Hydraulic Actuator Overhauling Services",
    "date": "2025-12-23",
    "author": "Admin",
    "image": "/images/1771331553-4707-thum1.jpg",
    "excerpt": "Complete VRCS retrofit works and Damcos or Nakakita hydraulic actuator overhauling, solenoid banks, position indicators, and HPU servicing.",
    "blocks": [
      {
        "type": "p",
        "text": "Tankers and bulk carriers depend on responsive Valve Remote Control Systems (VRCS) for safe ballast and cargo operations. Internal actuator seal bypass, stuck solenoid valves, or inaccurate valve position indicators can delay port turnaround."
      },
      {
        "type": "p",
        "text": "We deliver turnkey VRCS retrofits and precision actuator overhauling for leading OEM brands including Damcos and Nakakita, restoring tight shut-off, accurate open/close indication, and reliable hydraulic power unit (HPU) pressure."
      },
      {
        "type": "list",
        "items": [
          "Hydraulic actuator strip-down, barrel inspection, and seal kit renewal (Damcos, Nakakita).",
          "Solenoid valve bank servicing and electrical coil/wiring diagnostics.",
          "Valve opening indicator calibration and mimic console verification.",
          "HPU pump, accumulator, and pressure switch testing."
        ]
      }
    ]
  }
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What marine services do you provide?',
    answer:
      'We provide complete dry dock services including steering gear overhauling, hydraulic system repairs, deck crane servicing, anchor windlass repairs, VRCS retrofitting, main engine auxiliary support and pneumatic maneuvering system maintenance.',
  },
  {
    id: 'faq-2',
    question: 'How do I schedule an inspection or mobilization?',
    answer:
      'You can schedule a service or riding squad mobilization by calling or WhatsApping +91-7303132219, emailing splg@splgengineers.com, or submitting the Request a Quote form on our website.',
  },
  {
    id: 'faq-3',
    question: 'Do you supply genuine spare parts?',
    answer:
      'Yes, we supply genuine spares including Rexroth and Aventics components, hydraulic seals, actuator kits, and other certified marine spare parts as per maker’s manual.',
  },
  {
    id: 'faq-4',
    question: 'How can we request a quotation or technical support?',
    answer:
      'You can contact us directly through phone, email or by submitting a Request a Quote form. Our team will respond quickly with technical assistance and a detailed quotation.',
  },
];

export const SERVICE_LOCATIONS = [
  {
    name: 'Mumbai (Head Office & Workshop)',
    region: 'India',
    details: 'Kolsa Bunder, 276/16/10, Reay Rd, Darukhana, Mazgaon, Mumbai, Maharashtra 400010',
  },
  {
    name: 'United Arab Emirates (UAE)',
    region: 'Middle East Ports & Anchorages',
    details: 'Onboard riding squads for dry dock, port stay, and anchorage vessel repairs.',
  },
  {
    name: 'Singapore',
    region: 'Southeast Asia Hub',
    details: 'Rapid marine hydraulic, VRCS, deck crane & main engine support.',
  },
  {
    name: 'Egypt',
    region: 'Suez & Mediterranean Corridor',
    details: 'Seaman Book holding engineers available for voyage & anchorage attendance.',
  },
  {
    name: 'Oman',
    region: 'Gulf & Arabian Sea Ports',
    details: 'Steering gear, hydraulic winch, valve actuator, and ME unit decarb support.',
  },
];
