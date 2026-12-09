// Site registry (all sites, people, phone numbers and emails are fictional).
// Phone numbers use the reserved 555-01xx range and emails use the reserved example.org domain.
export const sites = [
 {
  "id": "SITE-0001",
  "name": "Heartland University Cancer Center",
  "aliases": [
   "Heartland Univ. Cancer Ctr",
   "HUCC",
   "Heartland University Cancer Center - Omaha",
   "University Cancer Center (Heartland)"
  ],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0183",
  "staff": [
   {
    "name": "Molly Castellanos, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0155",
    "email": "molly.castellanos@heartland-university-cancer-center.example.org"
   },
   {
    "name": "Aisha Okonkwo",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0123",
    "email": "aisha.okonkwo@heartland-university-cancer-center.example.org"
   },
   {
    "name": "Mei Hart",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0183",
    "email": "mei.hart@heartland-university-cancer-center.example.org"
   }
  ],
  "investigators": [
   "INV-0001",
   "INV-0002"
  ],
  "performance": {
   "trials_3y": 22,
   "participants_3y": 637,
   "median_startup_days": 161,
   "enrolled_per_month": 2.9,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0002",
  "name": "Lakeshore Comprehensive Cancer Institute",
  "aliases": [
   "Lakeshore Cancer Institute",
   "LCCI",
   "Lakeshore Comp. Cancer Inst."
  ],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0186",
  "staff": [
   {
    "name": "Jordan Kowalski, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0172",
    "email": "jordan.kowalski@lakeshore-comprehensive-cancer-institute.example.org"
   },
   {
    "name": "Ellen Russo",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0194",
    "email": "ellen.russo@lakeshore-comprehensive-cancer-institute.example.org"
   },
   {
    "name": "Ingrid Banerjee",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0166",
    "email": "ingrid.banerjee@lakeshore-comprehensive-cancer-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0003",
   "INV-0004"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 36,
   "median_startup_days": 116,
   "enrolled_per_month": 0.9,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0003",
  "name": "Gulf Coast Oncology Research Hospital",
  "aliases": [
   "Gulf Coast Oncology",
   "GCORH",
   "Gulf Coast Onc. Research Hosp."
  ],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0182",
  "staff": [
   {
    "name": "Marcus Herrera, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0109",
    "email": "marcus.herrera@gulf-coast-oncology-research-hospital.example.org"
   },
   {
    "name": "Irene Cole",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0128",
    "email": "irene.cole@gulf-coast-oncology-research-hospital.example.org"
   },
   {
    "name": "Paul Hollis",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0144",
    "email": "paul.hollis@gulf-coast-oncology-research-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0005",
   "INV-0006"
  ],
  "performance": {
   "trials_3y": 1,
   "participants_3y": 6,
   "median_startup_days": 132,
   "enrolled_per_month": 0.4,
   "retention_pct": 72
  }
 },
 {
  "id": "SITE-0004",
  "name": "Northfield Clinic Cancer Program",
  "aliases": [],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "rochester",
  "city": "Rochester",
  "state": "MN",
  "lat": 44.0121,
  "lng": -92.4802,
  "phone": "(507) 555-0189",
  "staff": [
   {
    "name": "Rebecca Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(507) 555-0142",
    "email": "rebecca.watanabe@northfield-clinic-cancer-program.example.org"
   },
   {
    "name": "Elena Romero",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0113",
    "email": "elena.romero@northfield-clinic-cancer-program.example.org"
   },
   {
    "name": "Rosa Nakamura",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0183",
    "email": "rosa.nakamura@northfield-clinic-cancer-program.example.org"
   }
  ],
  "investigators": [
   "INV-0007",
   "INV-0008"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 133,
   "enrolled_per_month": 0.4,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0005",
  "name": "Commonwealth Head and Neck Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "onc"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0124",
  "staff": [
   {
    "name": "Luis Natarajan, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0106",
    "email": "luis.natarajan@commonwealth-head-and-neck-institute.example.org"
   },
   {
    "name": "Anika Bell",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0124",
    "email": "anika.bell@commonwealth-head-and-neck-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0009",
   "INV-0010"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 127,
   "enrolled_per_month": 0.4,
   "retention_pct": 91
  }
 },
 {
  "id": "SITE-0006",
  "name": "Cascade Cancer Alliance",
  "aliases": [],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0140",
  "staff": [
   {
    "name": "Tyler Nakamura, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0137",
    "email": "tyler.nakamura@cascade-cancer-alliance.example.org"
   },
   {
    "name": "Rachel Castellanos",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0134",
    "email": "rachel.castellanos@cascade-cancer-alliance.example.org"
   },
   {
    "name": "Mateo Whitfield",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0137",
    "email": "mateo.whitfield@cascade-cancer-alliance.example.org"
   }
  ],
  "investigators": [
   "INV-0011",
   "INV-0012"
  ],
  "performance": {
   "trials_3y": 21,
   "participants_3y": 654,
   "median_startup_days": 50,
   "enrolled_per_month": 3.1,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0007",
  "name": "Cumberland Medical Research Center",
  "aliases": [
   "Cumberland Med Research Ctr",
   "CMRC"
  ],
  "type": "academic",
  "focus": [
   "onc",
   "general"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0191",
  "staff": [
   {
    "name": "Nora Tanaka, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0159",
    "email": "nora.tanaka@cumberland-medical-research-center.example.org"
   },
   {
    "name": "Ingrid Carter",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0194",
    "email": "ingrid.carter@cumberland-medical-research-center.example.org"
   },
   {
    "name": "Brian Jensen",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0142",
    "email": "brian.jensen@cumberland-medical-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0013",
   "INV-0014",
   "INV-0015"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 180,
   "median_startup_days": 117,
   "enrolled_per_month": 3.6,
   "retention_pct": 75
  }
 },
 {
  "id": "SITE-0008",
  "name": "Twin Rivers Cancer Research Unit",
  "aliases": [],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0138",
  "staff": [
   {
    "name": "Leila Jensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0119",
    "email": "leila.jensen@twin-rivers-cancer-research-unit.example.org"
   },
   {
    "name": "Elena Ortega",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0128",
    "email": "elena.ortega@twin-rivers-cancer-research-unit.example.org"
   },
   {
    "name": "Marcus Brandt",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0129",
    "email": "marcus.brandt@twin-rivers-cancer-research-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0016",
   "INV-0017"
  ],
  "performance": {
   "trials_3y": 18,
   "participants_3y": 257,
   "median_startup_days": 142,
   "enrolled_per_month": 1.4,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0009",
  "name": "Front Range Oncology Partners",
  "aliases": [],
  "type": "community",
  "focus": [
   "onc"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0186",
  "staff": [
   {
    "name": "Irene Ruiz, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0107",
    "email": "irene.ruiz@front-range-oncology-partners.example.org"
   },
   {
    "name": "Felix Tanaka",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0163",
    "email": "felix.tanaka@front-range-oncology-partners.example.org"
   }
  ],
  "investigators": [
   "INV-0018",
   "INV-0019"
  ],
  "performance": {
   "trials_3y": 7,
   "participants_3y": 178,
   "median_startup_days": 114,
   "enrolled_per_month": 2.5,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0010",
  "name": "Peachtree Clinical Cancer Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0107",
  "staff": [
   {
    "name": "Sofia Moran, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0160",
    "email": "sofia.moran@peachtree-clinical-cancer-center.example.org"
   },
   {
    "name": "Naomi Medina",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0122",
    "email": "naomi.medina@peachtree-clinical-cancer-center.example.org"
   },
   {
    "name": "Sara Whitaker",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0151",
    "email": "sara.whitaker@peachtree-clinical-cancer-center.example.org"
   }
  ],
  "investigators": [
   "INV-0020",
   "INV-0021"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 11,
   "median_startup_days": 101,
   "enrolled_per_month": 0.6,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0011",
  "name": "Hudson Valley Cancer Institute",
  "aliases": [],
  "type": "academic",
  "focus": [
   "onc"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0142",
  "staff": [
   {
    "name": "Ethan Russo, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0184",
    "email": "ethan.russo@hudson-valley-cancer-institute.example.org"
   },
   {
    "name": "Anthony Price",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0152",
    "email": "anthony.price@hudson-valley-cancer-institute.example.org"
   },
   {
    "name": "Fatima Alvarez",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0154",
    "email": "fatima.alvarez@hudson-valley-cancer-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0022",
   "INV-0023"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 113,
   "median_startup_days": 115,
   "enrolled_per_month": 2.2,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0012",
  "name": "Schuylkill Radiation Oncology Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "onc"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0159",
  "staff": [
   {
    "name": "Andre Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0164",
    "email": "andre.whitaker@schuylkill-radiation-oncology-center.example.org"
   },
   {
    "name": "Claire Pike",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0168",
    "email": "claire.pike@schuylkill-radiation-oncology-center.example.org"
   }
  ],
  "investigators": [
   "INV-0024",
   "INV-0025"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 46,
   "median_startup_days": 54,
   "enrolled_per_month": 1.2,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0013",
  "name": "Prairie Cancer Research Center",
  "aliases": [],
  "type": "community",
  "focus": [
   "onc"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0160",
  "staff": [
   {
    "name": "Gabriela Kowalski, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0110",
    "email": "gabriela.kowalski@prairie-cancer-research-center.example.org"
   },
   {
    "name": "Owen Lopez",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0133",
    "email": "owen.lopez@prairie-cancer-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0026",
   "INV-0027"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 198,
   "median_startup_days": 105,
   "enrolled_per_month": 1.7,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0014",
  "name": "Riverbend University Hospital",
  "aliases": [
   "Riverbend Univ Hospital",
   "RUH",
   "University Hospital, Riverbend",
   "Riverbend University Hospitals and Clinics"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro",
   "metab"
  ],
  "city_key": "iowacity",
  "city": "Iowa City",
  "state": "IA",
  "lat": 41.6611,
  "lng": -91.5302,
  "phone": "(319) 555-0133",
  "staff": [
   {
    "name": "Jamal Tanaka, RN",
    "role": "Research nurse coordinator",
    "phone": "(319) 555-0153",
    "email": "jamal.tanaka@riverbend-university-hospital.example.org"
   },
   {
    "name": "Laura Whitaker",
    "role": "Clinical research coordinator",
    "phone": "(319) 555-0167",
    "email": "laura.whitaker@riverbend-university-hospital.example.org"
   },
   {
    "name": "Rebecca Medina",
    "role": "Clinical research coordinator",
    "phone": "(319) 555-0183",
    "email": "rebecca.medina@riverbend-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0028",
   "INV-0029",
   "INV-0030",
   "INV-0031"
  ],
  "performance": {
   "trials_3y": 13,
   "participants_3y": 488,
   "median_startup_days": 67,
   "enrolled_per_month": 2.9,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0015",
  "name": "Desert Sky Cancer Center",
  "aliases": [],
  "type": "community",
  "focus": [
   "onc"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0120",
  "staff": [
   {
    "name": "Claire Stein, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0134",
    "email": "claire.stein@desert-sky-cancer-center.example.org"
   },
   {
    "name": "Leah Medina",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0194",
    "email": "leah.medina@desert-sky-cancer-center.example.org"
   }
  ],
  "investigators": [
   "INV-0032",
   "INV-0033"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 218,
   "median_startup_days": 134,
   "enrolled_per_month": 4.2,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0016",
  "name": "Pacific Crest Medical Center",
  "aliases": [
   "Pacific Crest Med Ctr",
   "PCMC",
   "Pacific Crest Medical Centre"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "metab"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0139",
  "staff": [
   {
    "name": "Tamara Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0196",
    "email": "tamara.whitaker@pacific-crest-medical-center.example.org"
   },
   {
    "name": "Wei Lindholm",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0117",
    "email": "wei.lindholm@pacific-crest-medical-center.example.org"
   },
   {
    "name": "Rebecca Novak",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0141",
    "email": "rebecca.novak@pacific-crest-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0034",
   "INV-0035",
   "INV-0036",
   "INV-0037"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 166,
   "median_startup_days": 91,
   "enrolled_per_month": 1.6,
   "retention_pct": 72
  }
 },
 {
  "id": "SITE-0017",
  "name": "Commonwealth Early Drug Development Unit",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "onc",
   "phase1"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0116",
  "staff": [
   {
    "name": "Grace Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0135",
    "email": "grace.watanabe@commonwealth-early-drug-development-unit.example.org"
   },
   {
    "name": "Aisha Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0110",
    "email": "aisha.vasquez@commonwealth-early-drug-development-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0038",
   "INV-0039"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 297,
   "median_startup_days": 67,
   "enrolled_per_month": 3.8,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0018",
  "name": "Schuylkill Women's Cancer Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "onc"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0149",
  "staff": [
   {
    "name": "Luis Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0192",
    "email": "luis.watanabe@schuylkill-women-s-cancer-center.example.org"
   },
   {
    "name": "Naomi Watanabe",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0183",
    "email": "naomi.watanabe@schuylkill-women-s-cancer-center.example.org"
   }
  ],
  "investigators": [
   "INV-0040",
   "INV-0041"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 130,
   "median_startup_days": 72,
   "enrolled_per_month": 2.5,
   "retention_pct": 96
  }
 },
 {
  "id": "SITE-0019",
  "name": "Missouri Valley Heart Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0113",
  "staff": [
   {
    "name": "Mateo Greene, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0159",
    "email": "mateo.greene@missouri-valley-heart-institute.example.org"
   },
   {
    "name": "Dana Whitaker",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0137",
    "email": "dana.whitaker@missouri-valley-heart-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0042",
   "INV-0043"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 58,
   "median_startup_days": 133,
   "enrolled_per_month": 1.1,
   "retention_pct": 73
  }
 },
 {
  "id": "SITE-0020",
  "name": "Plaza Cardiology Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0188",
  "staff": [
   {
    "name": "Chloe Cole, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0111",
    "email": "chloe.cole@plaza-cardiology-research.example.org"
   },
   {
    "name": "Claire Lindholm",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0108",
    "email": "claire.lindholm@plaza-cardiology-research.example.org"
   }
  ],
  "investigators": [
   "INV-0044",
   "INV-0045"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 101,
   "enrolled_per_month": 0.4,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0021",
  "name": "Southern Heart Research Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0119",
  "staff": [
   {
    "name": "Victor Vasquez, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0121",
    "email": "victor.vasquez@southern-heart-research-center.example.org"
   },
   {
    "name": "Owen Okonkwo",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0172",
    "email": "owen.okonkwo@southern-heart-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0046",
   "INV-0047"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 135,
   "median_startup_days": 86,
   "enrolled_per_month": 2.2,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0022",
  "name": "Lakeview Cardiovascular Group",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0184",
  "staff": [
   {
    "name": "Wei Silva, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0193",
    "email": "wei.silva@lakeview-cardiovascular-group.example.org"
   },
   {
    "name": "Ellen Olafsen",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0138",
    "email": "ellen.olafsen@lakeview-cardiovascular-group.example.org"
   }
  ],
  "investigators": [
   "INV-0048",
   "INV-0049"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 31,
   "median_startup_days": 107,
   "enrolled_per_month": 0.5,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0023",
  "name": "Bayou Heart and Vascular",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0131",
  "staff": [
   {
    "name": "Claire Olafsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0154",
    "email": "claire.olafsen@bayou-heart-and-vascular.example.org"
   },
   {
    "name": "Ethan Fitzgerald",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0176",
    "email": "ethan.fitzgerald@bayou-heart-and-vascular.example.org"
   }
  ],
  "investigators": [
   "INV-0050",
   "INV-0051"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 98,
   "median_startup_days": 92,
   "enrolled_per_month": 1.9,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0024",
  "name": "Music City Cardiovascular Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0152",
  "staff": [
   {
    "name": "Jamal Whitfield, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0103",
    "email": "jamal.whitfield@music-city-cardiovascular-research.example.org"
   },
   {
    "name": "Gabriela Kim",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0151",
    "email": "gabriela.kim@music-city-cardiovascular-research.example.org"
   }
  ],
  "investigators": [
   "INV-0052",
   "INV-0053"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 81,
   "enrolled_per_month": 0.4,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0025",
  "name": "Valley Heart Research Partners",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0193",
  "staff": [
   {
    "name": "Wei Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0114",
    "email": "wei.whitaker@valley-heart-research-partners.example.org"
   },
   {
    "name": "Sara Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0155",
    "email": "sara.vasquez@valley-heart-research-partners.example.org"
   }
  ],
  "investigators": [
   "INV-0054",
   "INV-0055"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 92,
   "enrolled_per_month": 0.4,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0026",
  "name": "Gotham Lipid Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio",
   "metab"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0155",
  "staff": [
   {
    "name": "Claire Feld, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0112",
    "email": "claire.feld@gotham-lipid-clinic.example.org"
   },
   {
    "name": "Aisha Natarajan",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0146",
    "email": "aisha.natarajan@gotham-lipid-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0056",
   "INV-0057"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 35,
   "median_startup_days": 91,
   "enrolled_per_month": 1.7,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0027",
  "name": "North Star Heart Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0156",
  "staff": [
   {
    "name": "Dana Ortega, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0189",
    "email": "dana.ortega@north-star-heart-center.example.org"
   },
   {
    "name": "Fatima Dubois",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0103",
    "email": "fatima.dubois@north-star-heart-center.example.org"
   }
  ],
  "investigators": [
   "INV-0058",
   "INV-0059"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 66,
   "median_startup_days": 158,
   "enrolled_per_month": 0.7,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0028",
  "name": "Back Bay Heart Rhythm Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0131",
  "staff": [
   {
    "name": "Ethan Grant, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0143",
    "email": "ethan.grant@back-bay-heart-rhythm-center.example.org"
   },
   {
    "name": "Priya Banerjee",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0156",
    "email": "priya.banerjee@back-bay-heart-rhythm-center.example.org"
   }
  ],
  "investigators": [
   "INV-0060",
   "INV-0061"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 69,
   "median_startup_days": 95,
   "enrolled_per_month": 1.7,
   "retention_pct": 75
  }
 },
 {
  "id": "SITE-0029",
  "name": "Rocky Mountain Arrhythmia Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0186",
  "staff": [
   {
    "name": "Tamara Okafor, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0152",
    "email": "tamara.okafor@rocky-mountain-arrhythmia-research.example.org"
   },
   {
    "name": "Ingrid Brandt",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0179",
    "email": "ingrid.brandt@rocky-mountain-arrhythmia-research.example.org"
   }
  ],
  "investigators": [
   "INV-0062",
   "INV-0063"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 76,
   "median_startup_days": 102,
   "enrolled_per_month": 2.5,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0030",
  "name": "Puget Sound Heart Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0190",
  "staff": [
   {
    "name": "Naomi Grant, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0107",
    "email": "naomi.grant@puget-sound-heart-institute.example.org"
   },
   {
    "name": "Ana Tanaka",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0188",
    "email": "ana.tanaka@puget-sound-heart-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0064",
   "INV-0065"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 55,
   "median_startup_days": 52,
   "enrolled_per_month": 1.8,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0031",
  "name": "Westside Community Health Network",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "cardio",
   "metab",
   "mh"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0153",
  "staff": [
   {
    "name": "Fatima Carter, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0141",
    "email": "fatima.carter@westside-community-health-network.example.org"
   },
   {
    "name": "Omar Yamada",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0169",
    "email": "omar.yamada@westside-community-health-network.example.org"
   }
  ],
  "investigators": [
   "INV-0066",
   "INV-0067"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 213,
   "median_startup_days": 121,
   "enrolled_per_month": 4.2,
   "retention_pct": 77
  }
 },
 {
  "id": "SITE-0032",
  "name": "South Shore Family Health Center",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "metab",
   "mh"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0167",
  "staff": [
   {
    "name": "Imani Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0177",
    "email": "imani.watanabe@south-shore-family-health-center.example.org"
   },
   {
    "name": "Mei Novak",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0188",
    "email": "mei.novak@south-shore-family-health-center.example.org"
   }
  ],
  "investigators": [
   "INV-0068",
   "INV-0069"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 252,
   "median_startup_days": 117,
   "enrolled_per_month": 2.5,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0033",
  "name": "East End Community Clinic",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "metab"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0141",
  "staff": [
   {
    "name": "Elena Dubois, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0121",
    "email": "elena.dubois@east-end-community-clinic.example.org"
   },
   {
    "name": "Leah Whitfield",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0195",
    "email": "leah.whitfield@east-end-community-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0070",
   "INV-0071"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 89,
   "enrolled_per_month": 0.4,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0034",
  "name": "Sonoran Diabetes Research Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0164",
  "staff": [
   {
    "name": "Rosa Jensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0179",
    "email": "rosa.jensen@sonoran-diabetes-research-institute.example.org"
   },
   {
    "name": "Elena Yamada",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0161",
    "email": "elena.yamada@sonoran-diabetes-research-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0072",
   "INV-0073"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 117,
   "enrolled_per_month": 0.4,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0035",
  "name": "Music City Endocrine Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0128",
  "staff": [
   {
    "name": "Jamal Hollis, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0113",
    "email": "jamal.hollis@music-city-endocrine-research.example.org"
   },
   {
    "name": "Kwame Kowalski",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0199",
    "email": "kwame.kowalski@music-city-endocrine-research.example.org"
   }
  ],
  "investigators": [
   "INV-0074",
   "INV-0075"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 76,
   "enrolled_per_month": 0.4,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0036",
  "name": "Mile High Metabolic Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0141",
  "staff": [
   {
    "name": "Jordan Natarajan, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0181",
    "email": "jordan.natarajan@mile-high-metabolic-center.example.org"
   },
   {
    "name": "Ana Feld",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0171",
    "email": "ana.feld@mile-high-metabolic-center.example.org"
   }
  ],
  "investigators": [
   "INV-0076",
   "INV-0077"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 88,
   "enrolled_per_month": 0.4,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0037",
  "name": "Back Bay Metabolic Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0155",
  "staff": [
   {
    "name": "Derek Olafsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0110",
    "email": "derek.olafsen@back-bay-metabolic-research.example.org"
   },
   {
    "name": "Hannah Brooks",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0112",
    "email": "hannah.brooks@back-bay-metabolic-research.example.org"
   }
  ],
  "investigators": [
   "INV-0078",
   "INV-0079"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 147,
   "enrolled_per_month": 0.4,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0038",
  "name": "Bayou Weight Management Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0131",
  "staff": [
   {
    "name": "Victor Dunn, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0162",
    "email": "victor.dunn@bayou-weight-management-center.example.org"
   },
   {
    "name": "Paul Tanaka",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0100",
    "email": "paul.tanaka@bayou-weight-management-center.example.org"
   }
  ],
  "investigators": [
   "INV-0080",
   "INV-0081"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 229,
   "median_startup_days": 88,
   "enrolled_per_month": 3.7,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0039",
  "name": "Puget Sound Metabolism Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0145",
  "staff": [
   {
    "name": "Elena Lindholm, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0133",
    "email": "elena.lindholm@puget-sound-metabolism-clinic.example.org"
   },
   {
    "name": "Molly Lopez",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0190",
    "email": "molly.lopez@puget-sound-metabolism-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0082",
   "INV-0083"
  ],
  "performance": {
   "trials_3y": 7,
   "participants_3y": 290,
   "median_startup_days": 147,
   "enrolled_per_month": 4,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0040",
  "name": "Front Range Children's Diabetes Center",
  "aliases": [],
  "type": "children",
  "focus": [
   "metab",
   "peds"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0129",
  "staff": [
   {
    "name": "Andre Whitfield, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0152",
    "email": "andre.whitfield@front-range-children-s-diabetes-center.example.org"
   },
   {
    "name": "Leila Greene",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0170",
    "email": "leila.greene@front-range-children-s-diabetes-center.example.org"
   }
  ],
  "investigators": [
   "INV-0084",
   "INV-0085"
  ],
  "performance": {
   "trials_3y": 7,
   "participants_3y": 313,
   "median_startup_days": 118,
   "enrolled_per_month": 3.3,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0041",
  "name": "North Star Children's Hospital",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0101",
  "staff": [
   {
    "name": "Ana Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0113",
    "email": "ana.whitaker@north-star-children-s-hospital.example.org"
   },
   {
    "name": "Ethan Hollis",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0130",
    "email": "ethan.hollis@north-star-children-s-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0086",
   "INV-0087"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 99,
   "enrolled_per_month": 0.7,
   "retention_pct": 75
  }
 },
 {
  "id": "SITE-0042",
  "name": "Harborline Pediatric Endocrinology",
  "aliases": [],
  "type": "children",
  "focus": [
   "metab",
   "peds"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0193",
  "staff": [
   {
    "name": "Ingrid Delgado, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0177",
    "email": "ingrid.delgado@harborline-pediatric-endocrinology.example.org"
   },
   {
    "name": "Naomi Brooks",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0130",
    "email": "naomi.brooks@harborline-pediatric-endocrinology.example.org"
   }
  ],
  "investigators": [
   "INV-0088",
   "INV-0089"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 76,
   "median_startup_days": 101,
   "enrolled_per_month": 0.7,
   "retention_pct": 81
  }
 },
 {
  "id": "SITE-0043",
  "name": "Bayou Liver Research Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab",
   "gi"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0132",
  "staff": [
   {
    "name": "Samuel Yamada, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0140",
    "email": "samuel.yamada@bayou-liver-research-center.example.org"
   },
   {
    "name": "Monique Han",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0149",
    "email": "monique.han@bayou-liver-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0090",
   "INV-0091"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 45,
   "enrolled_per_month": 0.7,
   "retention_pct": 72
  }
 },
 {
  "id": "SITE-0044",
  "name": "Southern Liver Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "metab",
   "gi"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0173",
  "staff": [
   {
    "name": "Leila Natarajan, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0150",
    "email": "leila.natarajan@southern-liver-institute.example.org"
   },
   {
    "name": "Anika Chen",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0126",
    "email": "anika.chen@southern-liver-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0092",
   "INV-0093"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 13,
   "median_startup_days": 137,
   "enrolled_per_month": 0.7,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0045",
  "name": "Northfield Clinic Memory Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "rochester",
  "city": "Rochester",
  "state": "MN",
  "lat": 44.0121,
  "lng": -92.4802,
  "phone": "(507) 555-0188",
  "staff": [
   {
    "name": "Sofia Rossi, RN",
    "role": "Research nurse coordinator",
    "phone": "(507) 555-0177",
    "email": "sofia.rossi@northfield-clinic-memory-center.example.org"
   },
   {
    "name": "Nora Ortega",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0156",
    "email": "nora.ortega@northfield-clinic-memory-center.example.org"
   }
  ],
  "investigators": [
   "INV-0094",
   "INV-0095"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 128,
   "enrolled_per_month": 0.7,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0046",
  "name": "Charles River Memory Research Unit",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0171",
  "staff": [
   {
    "name": "Wei Abara, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0133",
    "email": "wei.abara@charles-river-memory-research-unit.example.org"
   },
   {
    "name": "Hannah Ortega",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0194",
    "email": "hannah.ortega@charles-river-memory-research-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0096",
   "INV-0097"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 67,
   "enrolled_per_month": 0.7,
   "retention_pct": 85
  }
 },
 {
  "id": "SITE-0047",
  "name": "Desert Memory and Aging Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0136",
  "staff": [
   {
    "name": "Rebecca Lindholm, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0129",
    "email": "rebecca.lindholm@desert-memory-and-aging-institute.example.org"
   },
   {
    "name": "Ravi Novak",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0180",
    "email": "ravi.novak@desert-memory-and-aging-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0098",
   "INV-0099"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 118,
   "median_startup_days": 80,
   "enrolled_per_month": 2.2,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0048",
  "name": "Peachtree Brain Health Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0184",
  "staff": [
   {
    "name": "Lena Bell, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0140",
    "email": "lena.bell@peachtree-brain-health-center.example.org"
   },
   {
    "name": "Dana Herrera",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0175",
    "email": "dana.herrera@peachtree-brain-health-center.example.org"
   }
  ],
  "investigators": [
   "INV-0100",
   "INV-0101"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 221,
   "median_startup_days": 128,
   "enrolled_per_month": 3.3,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0049",
  "name": "Puget Sound Memory Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0133",
  "staff": [
   {
    "name": "Paul Delgado, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0157",
    "email": "paul.delgado@puget-sound-memory-clinic.example.org"
   },
   {
    "name": "Rosa Kim",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0167",
    "email": "rosa.kim@puget-sound-memory-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0064",
   "INV-0102",
   "INV-0103"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 29,
   "median_startup_days": 146,
   "enrolled_per_month": 1.1,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0050",
  "name": "Heartland Alzheimer Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0102",
  "staff": [
   {
    "name": "Jamal Russo, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0102",
    "email": "jamal.russo@heartland-alzheimer-research.example.org"
   },
   {
    "name": "Miguel Price",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0124",
    "email": "miguel.price@heartland-alzheimer-research.example.org"
   }
  ],
  "investigators": [
   "INV-0104",
   "INV-0105"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 66,
   "median_startup_days": 67,
   "enrolled_per_month": 2.1,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0051",
  "name": "Cumberland Movement Disorders Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0153",
  "staff": [
   {
    "name": "Darius Feld, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0118",
    "email": "darius.feld@cumberland-movement-disorders-clinic.example.org"
   },
   {
    "name": "Felix Cole",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0155",
    "email": "felix.cole@cumberland-movement-disorders-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0106",
   "INV-0107"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 77,
   "enrolled_per_month": 0.4,
   "retention_pct": 77
  }
 },
 {
  "id": "SITE-0052",
  "name": "Lakeview Neurology Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0101",
  "staff": [
   {
    "name": "Jordan Lopez, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0194",
    "email": "jordan.lopez@lakeview-neurology-research.example.org"
   },
   {
    "name": "Yuki Petrov",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0152",
    "email": "yuki.petrov@lakeview-neurology-research.example.org"
   }
  ],
  "investigators": [
   "INV-0108",
   "INV-0109"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 24,
   "median_startup_days": 53,
   "enrolled_per_month": 0.9,
   "retention_pct": 91
  }
 },
 {
  "id": "SITE-0053",
  "name": "North Star Movement Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0139",
  "staff": [
   {
    "name": "Rebecca Tanaka, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0199",
    "email": "rebecca.tanaka@north-star-movement-center.example.org"
   },
   {
    "name": "Samuel Hart",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0137",
    "email": "samuel.hart@north-star-movement-center.example.org"
   }
  ],
  "investigators": [
   "INV-0110",
   "INV-0111"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 107,
   "enrolled_per_month": 0.4,
   "retention_pct": 85
  }
 },
 {
  "id": "SITE-0054",
  "name": "Rocky Mountain Neuroscience Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0107",
  "staff": [
   {
    "name": "Laura Price, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0176",
    "email": "laura.price@rocky-mountain-neuroscience-center.example.org"
   },
   {
    "name": "Fatima Jensen",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0131",
    "email": "fatima.jensen@rocky-mountain-neuroscience-center.example.org"
   }
  ],
  "investigators": [
   "INV-0112",
   "INV-0113"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 74,
   "median_startup_days": 136,
   "enrolled_per_month": 1.8,
   "retention_pct": 89
  }
 },
 {
  "id": "SITE-0055",
  "name": "Puget Sound Headache Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0195",
  "staff": [
   {
    "name": "Jamal Ortega, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0158",
    "email": "jamal.ortega@puget-sound-headache-center.example.org"
   },
   {
    "name": "Samuel Silva",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0193",
    "email": "samuel.silva@puget-sound-headache-center.example.org"
   }
  ],
  "investigators": [
   "INV-0114",
   "INV-0115"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 75,
   "enrolled_per_month": 0.4,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0056",
  "name": "Schuylkill Headache Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0109",
  "staff": [
   {
    "name": "Mateo Alvarez, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0159",
    "email": "mateo.alvarez@schuylkill-headache-institute.example.org"
   },
   {
    "name": "Lena Castellanos",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0164",
    "email": "lena.castellanos@schuylkill-headache-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0116",
   "INV-0117"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 149,
   "enrolled_per_month": 0.4,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0057",
  "name": "Gotham Neurology Associates",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "neuro"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0145",
  "staff": [
   {
    "name": "Gabriela Pike, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0183",
    "email": "gabriela.pike@gotham-neurology-associates.example.org"
   },
   {
    "name": "Jamal Mbeki",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0198",
    "email": "jamal.mbeki@gotham-neurology-associates.example.org"
   }
  ],
  "investigators": [
   "INV-0118",
   "INV-0119"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 92,
   "median_startup_days": 61,
   "enrolled_per_month": 4.4,
   "retention_pct": 72
  }
 },
 {
  "id": "SITE-0058",
  "name": "Cumberland Children's Neuromuscular Center",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds",
   "neuro"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0187",
  "staff": [
   {
    "name": "Claire Sorensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0135",
    "email": "claire.sorensen@cumberland-children-s-neuromuscular-center.example.org"
   },
   {
    "name": "Jamal Moran",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0136",
    "email": "jamal.moran@cumberland-children-s-neuromuscular-center.example.org"
   }
  ],
  "investigators": [
   "INV-0120",
   "INV-0121"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 194,
   "median_startup_days": 108,
   "enrolled_per_month": 1.9,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0059",
  "name": "Pacific Children's Hospital",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0135",
  "staff": [
   {
    "name": "Derek Carter, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0102",
    "email": "derek.carter@pacific-children-s-hospital.example.org"
   },
   {
    "name": "Kenji Hart",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0153",
    "email": "kenji.hart@pacific-children-s-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0122",
   "INV-0123"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 236,
   "median_startup_days": 103,
   "enrolled_per_month": 2.3,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0060",
  "name": "Lakeshore Children's Research Institute",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0144",
  "staff": [
   {
    "name": "Ellen Lindqvist, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0153",
    "email": "ellen.lindqvist@lakeshore-children-s-research-institute.example.org"
   },
   {
    "name": "Sara Moran",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0118",
    "email": "sara.moran@lakeshore-children-s-research-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0124",
   "INV-0125"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 330,
   "median_startup_days": 81,
   "enrolled_per_month": 2.8,
   "retention_pct": 74
  }
 },
 {
  "id": "SITE-0061",
  "name": "Gulf Coast Children's Hospital",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0137",
  "staff": [
   {
    "name": "Ethan Silva, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0107",
    "email": "ethan.silva@gulf-coast-children-s-hospital.example.org"
   },
   {
    "name": "Owen Ortega",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0140",
    "email": "owen.ortega@gulf-coast-children-s-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0126",
   "INV-0127"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 11,
   "median_startup_days": 62,
   "enrolled_per_month": 0.6,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0062",
  "name": "Front Range Children's Hospital",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0136",
  "staff": [
   {
    "name": "Gabriela Herrera, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0117",
    "email": "gabriela.herrera@front-range-children-s-hospital.example.org"
   },
   {
    "name": "Gabriela Delgado",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0121",
    "email": "gabriela.delgado@front-range-children-s-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0128",
   "INV-0129"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 16,
   "median_startup_days": 85,
   "enrolled_per_month": 0.6,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0063",
  "name": "Harborline Children's CF Center",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds",
   "resp"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0120",
  "staff": [
   {
    "name": "Wei Carter, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0142",
    "email": "wei.carter@harborline-children-s-cf-center.example.org"
   },
   {
    "name": "Miguel Haddad",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0108",
    "email": "miguel.haddad@harborline-children-s-cf-center.example.org"
   }
  ],
  "investigators": [
   "INV-0130",
   "INV-0131"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 341,
   "median_startup_days": 89,
   "enrolled_per_month": 2.6,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0064",
  "name": "Schuylkill Children's Cancer Center",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds",
   "onc"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0142",
  "staff": [
   {
    "name": "Carlos Petrov, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0157",
    "email": "carlos.petrov@schuylkill-children-s-cancer-center.example.org"
   },
   {
    "name": "Lena Romero",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0120",
    "email": "lena.romero@schuylkill-children-s-cancer-center.example.org"
   }
  ],
  "investigators": [
   "INV-0132",
   "INV-0133"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 215,
   "median_startup_days": 94,
   "enrolled_per_month": 3.3,
   "retention_pct": 75
  }
 },
 {
  "id": "SITE-0065",
  "name": "Puget Sound Children's Oncology",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds",
   "onc"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0139",
  "staff": [
   {
    "name": "Leila Lindgren, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0192",
    "email": "leila.lindgren@puget-sound-children-s-oncology.example.org"
   },
   {
    "name": "Anika Lindqvist",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0168",
    "email": "anika.lindqvist@puget-sound-children-s-oncology.example.org"
   }
  ],
  "investigators": [
   "INV-0134",
   "INV-0135"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 175,
   "median_startup_days": 60,
   "enrolled_per_month": 2.7,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0066",
  "name": "Gotham Mood Disorders Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0171",
  "staff": [
   {
    "name": "Tess Herrera, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0182",
    "email": "tess.herrera@gotham-mood-disorders-center.example.org"
   },
   {
    "name": "Gabriela Okafor",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0126",
    "email": "gabriela.okafor@gotham-mood-disorders-center.example.org"
   }
  ],
  "investigators": [
   "INV-0056",
   "INV-0136",
   "INV-0137"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 235,
   "median_startup_days": 128,
   "enrolled_per_month": 4.5,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0067",
  "name": "Westwood Psychiatry Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0185",
  "staff": [
   {
    "name": "Sofia Herrera, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0192",
    "email": "sofia.herrera@westwood-psychiatry-research.example.org"
   },
   {
    "name": "Molly Olafsen",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0142",
    "email": "molly.olafsen@westwood-psychiatry-research.example.org"
   }
  ],
  "investigators": [
   "INV-0138",
   "INV-0139"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 117,
   "median_startup_days": 153,
   "enrolled_per_month": 3,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0068",
  "name": "Peachtree Behavioral Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0151",
  "staff": [
   {
    "name": "Imani Hart, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0180",
    "email": "imani.hart@peachtree-behavioral-research.example.org"
   },
   {
    "name": "Rachel Abara",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0102",
    "email": "rachel.abara@peachtree-behavioral-research.example.org"
   }
  ],
  "investigators": [
   "INV-0140",
   "INV-0141"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 24,
   "median_startup_days": 136,
   "enrolled_per_month": 0.5,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0069",
  "name": "Missouri Valley Behavioral Health",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0117",
  "staff": [
   {
    "name": "Felix Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0147",
    "email": "felix.watanabe@missouri-valley-behavioral-health.example.org"
   },
   {
    "name": "Aisha Hollis",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0106",
    "email": "aisha.hollis@missouri-valley-behavioral-health.example.org"
   }
  ],
  "investigators": [
   "INV-0142",
   "INV-0143"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 345,
   "median_startup_days": 71,
   "enrolled_per_month": 2.6,
   "retention_pct": 81
  }
 },
 {
  "id": "SITE-0070",
  "name": "North Star Veterans Research Center",
  "aliases": [],
  "type": "veterans",
  "focus": [
   "mh",
   "general"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0170",
  "staff": [
   {
    "name": "Jamal Carter, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0103",
    "email": "jamal.carter@north-star-veterans-research-center.example.org"
   },
   {
    "name": "Leah Price",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0157",
    "email": "leah.price@north-star-veterans-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0144",
   "INV-0145"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 326,
   "median_startup_days": 161,
   "enrolled_per_month": 2.8,
   "retention_pct": 96
  }
 },
 {
  "id": "SITE-0071",
  "name": "Rocky Mountain Veterans Health",
  "aliases": [],
  "type": "veterans",
  "focus": [
   "mh",
   "general"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0132",
  "staff": [
   {
    "name": "Noah Natarajan, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0146",
    "email": "noah.natarajan@rocky-mountain-veterans-health.example.org"
   },
   {
    "name": "Sofia Chen",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0151",
    "email": "sofia.chen@rocky-mountain-veterans-health.example.org"
   }
  ],
  "investigators": [
   "INV-0146",
   "INV-0147"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 311,
   "median_startup_days": 90,
   "enrolled_per_month": 3,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0072",
  "name": "Desert Veterans Wellness Center",
  "aliases": [],
  "type": "veterans",
  "focus": [
   "mh",
   "general"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0113",
  "staff": [
   {
    "name": "Nora Sorensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0177",
    "email": "nora.sorensen@desert-veterans-wellness-center.example.org"
   },
   {
    "name": "Aisha Moran",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0139",
    "email": "aisha.moran@desert-veterans-wellness-center.example.org"
   }
  ],
  "investigators": [
   "INV-0148",
   "INV-0149"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 16,
   "median_startup_days": 135,
   "enrolled_per_month": 0.6,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0073",
  "name": "Plaza Primary Care Research",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "mh",
   "metab"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0174",
  "staff": [
   {
    "name": "Lena Fitzgerald, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0135",
    "email": "lena.fitzgerald@plaza-primary-care-research.example.org"
   },
   {
    "name": "Kenji Pike",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0102",
    "email": "kenji.pike@plaza-primary-care-research.example.org"
   }
  ],
  "investigators": [
   "INV-0150",
   "INV-0151"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 16,
   "median_startup_days": 145,
   "enrolled_per_month": 0.6,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0074",
  "name": "Missouri Valley Vaccine Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0156",
  "staff": [
   {
    "name": "Aisha Halvorsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0128",
    "email": "aisha.halvorsen@missouri-valley-vaccine-research.example.org"
   },
   {
    "name": "Lena Kowalczyk",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0147",
    "email": "lena.kowalczyk@missouri-valley-vaccine-research.example.org"
   }
  ],
  "investigators": [
   "INV-0152",
   "INV-0153"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 16,
   "median_startup_days": 151,
   "enrolled_per_month": 0.6,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0075",
  "name": "Valley Vaccine Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0156",
  "staff": [
   {
    "name": "Grace Banerjee, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0174",
    "email": "grace.banerjee@valley-vaccine-center.example.org"
   },
   {
    "name": "Naomi Fitzgerald",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0147",
    "email": "naomi.fitzgerald@valley-vaccine-center.example.org"
   }
  ],
  "investigators": [
   "INV-0154",
   "INV-0155"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 178,
   "median_startup_days": 85,
   "enrolled_per_month": 3.4,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0076",
  "name": "Northfield Clinic Vaccine Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "rochester",
  "city": "Rochester",
  "state": "MN",
  "lat": 44.0121,
  "lng": -92.4802,
  "phone": "(507) 555-0113",
  "staff": [
   {
    "name": "Mateo Han, RN",
    "role": "Research nurse coordinator",
    "phone": "(507) 555-0107",
    "email": "mateo.han@northfield-clinic-vaccine-research.example.org"
   },
   {
    "name": "Marcus Rossi",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0186",
    "email": "marcus.rossi@northfield-clinic-vaccine-research.example.org"
   }
  ],
  "investigators": [
   "INV-0156",
   "INV-0157"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 70,
   "median_startup_days": 144,
   "enrolled_per_month": 0.6,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0077",
  "name": "Southern Infectious Disease Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0193",
  "staff": [
   {
    "name": "Kenji Nakamura, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0113",
    "email": "kenji.nakamura@southern-infectious-disease-research.example.org"
   },
   {
    "name": "Ingrid Rossi",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0170",
    "email": "ingrid.rossi@southern-infectious-disease-research.example.org"
   }
  ],
  "investigators": [
   "INV-0158",
   "INV-0159"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 16,
   "median_startup_days": 57,
   "enrolled_per_month": 0.6,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0078",
  "name": "Puget Sound Vaccine Unit",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0183",
  "staff": [
   {
    "name": "Chloe Stein, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0124",
    "email": "chloe.stein@puget-sound-vaccine-unit.example.org"
   },
   {
    "name": "Felix Romero",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0199",
    "email": "felix.romero@puget-sound-vaccine-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0064",
   "INV-0160",
   "INV-0161"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 605,
   "median_startup_days": 132,
   "enrolled_per_month": 4.6,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0079",
  "name": "Gotham Vaccine Trials Unit",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0159",
  "staff": [
   {
    "name": "Gabriela Romero, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0120",
    "email": "gabriela.romero@gotham-vaccine-trials-unit.example.org"
   },
   {
    "name": "Chloe Tanaka",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0105",
    "email": "chloe.tanaka@gotham-vaccine-trials-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0162",
   "INV-0163"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 11,
   "median_startup_days": 70,
   "enrolled_per_month": 0.6,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0080",
  "name": "Bayou Vaccine Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0198",
  "staff": [
   {
    "name": "Paul Price, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0166",
    "email": "paul.price@bayou-vaccine-research.example.org"
   },
   {
    "name": "Chloe Romero",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0153",
    "email": "chloe.romero@bayou-vaccine-research.example.org"
   }
  ],
  "investigators": [
   "INV-0164",
   "INV-0165"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 121,
   "enrolled_per_month": 0.4,
   "retention_pct": 80
  }
 },
 {
  "id": "SITE-0081",
  "name": "North Star Vaccine Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0110",
  "staff": [
   {
    "name": "Luis Kim, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0153",
    "email": "luis.kim@north-star-vaccine-clinic.example.org"
   },
   {
    "name": "Kelly Halvorsen",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0148",
    "email": "kelly.halvorsen@north-star-vaccine-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0166",
   "INV-0167"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 24,
   "median_startup_days": 154,
   "enrolled_per_month": 0.4,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0082",
  "name": "Midtown HIV Research Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0122",
  "staff": [
   {
    "name": "Ravi Chen, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0164",
    "email": "ravi.chen@midtown-hiv-research-clinic.example.org"
   },
   {
    "name": "Elena Medina",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0101",
    "email": "elena.medina@midtown-hiv-research-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0168",
   "INV-0169"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 83,
   "median_startup_days": 62,
   "enrolled_per_month": 1.6,
   "retention_pct": 85
  }
 },
 {
  "id": "SITE-0083",
  "name": "Gotham Infectious Disease Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0192",
  "staff": [
   {
    "name": "Gabriela Brandt, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0197",
    "email": "gabriela.brandt@gotham-infectious-disease-center.example.org"
   },
   {
    "name": "Anika Lindgren",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0160",
    "email": "anika.lindgren@gotham-infectious-disease-center.example.org"
   }
  ],
  "investigators": [
   "INV-0056",
   "INV-0170",
   "INV-0171"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 138,
   "enrolled_per_month": 0.4,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0084",
  "name": "Westwood HIV Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0184",
  "staff": [
   {
    "name": "Irene Han, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0169",
    "email": "irene.han@westwood-hiv-research.example.org"
   },
   {
    "name": "Brian Chen",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0187",
    "email": "brian.chen@westwood-hiv-research.example.org"
   }
  ],
  "investigators": [
   "INV-0172",
   "INV-0173"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 236,
   "median_startup_days": 115,
   "enrolled_per_month": 2.5,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0085",
  "name": "Bayou Infectious Disease Associates",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0129",
  "staff": [
   {
    "name": "Mei Brooks, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0190",
    "email": "mei.brooks@bayou-infectious-disease-associates.example.org"
   },
   {
    "name": "Nora Natarajan",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0172",
    "email": "nora.natarajan@bayou-infectious-disease-associates.example.org"
   }
  ],
  "investigators": [
   "INV-0174",
   "INV-0175"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 54,
   "median_startup_days": 88,
   "enrolled_per_month": 1.3,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0086",
  "name": "Northfield Clinic Infectious Diseases",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "id"
  ],
  "city_key": "rochester",
  "city": "Rochester",
  "state": "MN",
  "lat": 44.0121,
  "lng": -92.4802,
  "phone": "(507) 555-0118",
  "staff": [
   {
    "name": "Ana Nakamura, RN",
    "role": "Research nurse coordinator",
    "phone": "(507) 555-0146",
    "email": "ana.nakamura@northfield-clinic-infectious-diseases.example.org"
   },
   {
    "name": "Marcus Grant",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0171",
    "email": "marcus.grant@northfield-clinic-infectious-diseases.example.org"
   }
  ],
  "investigators": [
   "INV-0176",
   "INV-0177"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 123,
   "enrolled_per_month": 0.4,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0087",
  "name": "Schuylkill GI Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "gi",
   "id"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0197",
  "staff": [
   {
    "name": "Brian Petrov, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0182",
    "email": "brian.petrov@schuylkill-gi-research.example.org"
   },
   {
    "name": "Laura Russo",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0112",
    "email": "laura.russo@schuylkill-gi-research.example.org"
   }
  ],
  "investigators": [
   "INV-0178",
   "INV-0179"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 29,
   "median_startup_days": 154,
   "enrolled_per_month": 0.7,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0088",
  "name": "Plaza Digestive Health Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "gi"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0180",
  "staff": [
   {
    "name": "Tess Kessler, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0148",
    "email": "tess.kessler@plaza-digestive-health-research.example.org"
   },
   {
    "name": "Jordan Stein",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0111",
    "email": "jordan.stein@plaza-digestive-health-research.example.org"
   }
  ],
  "investigators": [
   "INV-0180",
   "INV-0181"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 79,
   "median_startup_days": 110,
   "enrolled_per_month": 1.3,
   "retention_pct": 80
  }
 },
 {
  "id": "SITE-0089",
  "name": "Mile High Respiratory Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "resp"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0195",
  "staff": [
   {
    "name": "Joanna Brooks, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0105",
    "email": "joanna.brooks@mile-high-respiratory-research.example.org"
   },
   {
    "name": "Omar Hollis",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0193",
    "email": "omar.hollis@mile-high-respiratory-research.example.org"
   }
  ],
  "investigators": [
   "INV-0182",
   "INV-0183"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 101,
   "median_startup_days": 128,
   "enrolled_per_month": 3.3,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0090",
  "name": "Lakeview Asthma Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "resp"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0187",
  "staff": [
   {
    "name": "Luis Hart, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0140",
    "email": "luis.hart@lakeview-asthma-center.example.org"
   },
   {
    "name": "Tyler Chen",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0124",
    "email": "tyler.chen@lakeview-asthma-center.example.org"
   }
  ],
  "investigators": [
   "INV-0048",
   "INV-0184",
   "INV-0185"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 61,
   "enrolled_per_month": 0.4,
   "retention_pct": 90
  }
 },
 {
  "id": "SITE-0091",
  "name": "Music City Allergy and Asthma",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "resp",
   "immuno"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0154",
  "staff": [
   {
    "name": "Owen Kim, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0167",
    "email": "owen.kim@music-city-allergy-and-asthma.example.org"
   },
   {
    "name": "Elena Brandt",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0139",
    "email": "elena.brandt@music-city-allergy-and-asthma.example.org"
   }
  ],
  "investigators": [
   "INV-0186",
   "INV-0187"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 97,
   "enrolled_per_month": 0.4,
   "retention_pct": 91
  }
 },
 {
  "id": "SITE-0092",
  "name": "Back Bay Dermatology Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "immuno"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0167",
  "staff": [
   {
    "name": "Andre Halvorsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0101",
    "email": "andre.halvorsen@back-bay-dermatology-research.example.org"
   },
   {
    "name": "Claire Jensen",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0172",
    "email": "claire.jensen@back-bay-dermatology-research.example.org"
   }
  ],
  "investigators": [
   "INV-0188",
   "INV-0189"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 222,
   "median_startup_days": 90,
   "enrolled_per_month": 2.4,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0093",
  "name": "Desert Skin Research Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "immuno"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0194",
  "staff": [
   {
    "name": "Joanna Han, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0194",
    "email": "joanna.han@desert-skin-research-center.example.org"
   },
   {
    "name": "Joanna Delgado",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0184",
    "email": "joanna.delgado@desert-skin-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0190",
   "INV-0191"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 89,
   "enrolled_per_month": 0.4,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0094",
  "name": "Gotham Dermatology Trials",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "immuno"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0165",
  "staff": [
   {
    "name": "Miguel Alvarez, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0129",
    "email": "miguel.alvarez@gotham-dermatology-trials.example.org"
   },
   {
    "name": "Miguel Cole",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0168",
    "email": "miguel.cole@gotham-dermatology-trials.example.org"
   }
  ],
  "investigators": [
   "INV-0192",
   "INV-0193"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 81,
   "enrolled_per_month": 0.4,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0095",
  "name": "Plaza Kidney Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "kidney"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0104",
  "staff": [
   {
    "name": "Ana Chen, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0169",
    "email": "ana.chen@plaza-kidney-research.example.org"
   },
   {
    "name": "Claire Alvarez",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0196",
    "email": "claire.alvarez@plaza-kidney-research.example.org"
   }
  ],
  "investigators": [
   "INV-0194",
   "INV-0195"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 393,
   "median_startup_days": 49,
   "enrolled_per_month": 3.8,
   "retention_pct": 86
  }
 },
 {
  "id": "SITE-0096",
  "name": "Music City Nephrology",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "kidney"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0157",
  "staff": [
   {
    "name": "Hannah Delgado, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0162",
    "email": "hannah.delgado@music-city-nephrology.example.org"
   },
   {
    "name": "Tess Mbeki",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0107",
    "email": "tess.mbeki@music-city-nephrology.example.org"
   }
  ],
  "investigators": [
   "INV-0196",
   "INV-0197"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 115,
   "enrolled_per_month": 0.4,
   "retention_pct": 80
  }
 },
 {
  "id": "SITE-0097",
  "name": "Puget Sound Kidney Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "kidney"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0102",
  "staff": [
   {
    "name": "Victor Olafsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0184",
    "email": "victor.olafsen@puget-sound-kidney-center.example.org"
   },
   {
    "name": "Brian Ruiz",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0196",
    "email": "brian.ruiz@puget-sound-kidney-center.example.org"
   }
  ],
  "investigators": [
   "INV-0198",
   "INV-0199"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 208,
   "median_startup_days": 93,
   "enrolled_per_month": 2,
   "retention_pct": 77
  }
 },
 {
  "id": "SITE-0098",
  "name": "Heartland Clinical Pharmacology Unit",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "phase1"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0105",
  "staff": [
   {
    "name": "Leah Fitzgerald, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0141",
    "email": "leah.fitzgerald@heartland-clinical-pharmacology-unit.example.org"
   },
   {
    "name": "Brian Banerjee",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0199",
    "email": "brian.banerjee@heartland-clinical-pharmacology-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0200",
   "INV-0201"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 69,
   "median_startup_days": 97,
   "enrolled_per_month": 2.3,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0099",
  "name": "Prairie Phase 1 Research Unit",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "phase1"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0155",
  "staff": [
   {
    "name": "Owen Ward, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0113",
    "email": "owen.ward@prairie-phase-1-research-unit.example.org"
   },
   {
    "name": "Noah Ward",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0188",
    "email": "noah.ward@prairie-phase-1-research-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0202",
   "INV-0203"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 48,
   "median_startup_days": 125,
   "enrolled_per_month": 0.6,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0100",
  "name": "Desert Clinical Pharmacology",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "phase1"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0165",
  "staff": [
   {
    "name": "Laura Yamada, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0124",
    "email": "laura.yamada@desert-clinical-pharmacology.example.org"
   },
   {
    "name": "Kwame Delgado",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0190",
    "email": "kwame.delgado@desert-clinical-pharmacology.example.org"
   }
  ],
  "investigators": [
   "INV-0204",
   "INV-0205"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 216,
   "median_startup_days": 95,
   "enrolled_per_month": 2.5,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0101",
  "name": "Biscayne University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro",
   "id"
  ],
  "city_key": "miami",
  "city": "Miami",
  "state": "FL",
  "lat": 25.7617,
  "lng": -80.1918,
  "phone": "(305) 555-0164",
  "staff": [
   {
    "name": "Ravi Reyes, RN",
    "role": "Research nurse coordinator",
    "phone": "(305) 555-0119",
    "email": "ravi.reyes@biscayne-university-medical-center.example.org"
   },
   {
    "name": "Tyler Reyes",
    "role": "Clinical research coordinator",
    "phone": "(305) 555-0160",
    "email": "tyler.reyes@biscayne-university-medical-center.example.org"
   },
   {
    "name": "Tess Dunn",
    "role": "Clinical research coordinator",
    "phone": "(305) 555-0146",
    "email": "tess.dunn@biscayne-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0206",
   "INV-0207",
   "INV-0208",
   "INV-0209"
  ],
  "performance": {
   "trials_3y": 16,
   "participants_3y": 623,
   "median_startup_days": 58,
   "enrolled_per_month": 3.6,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0102",
  "name": "Coral Coast Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "immuno",
   "resp"
  ],
  "city_key": "miami",
  "city": "Miami",
  "state": "FL",
  "lat": 25.7617,
  "lng": -80.1918,
  "phone": "(305) 555-0163",
  "staff": [
   {
    "name": "Jamal Brandt, RN",
    "role": "Research nurse coordinator",
    "phone": "(305) 555-0139",
    "email": "jamal.brandt@coral-coast-clinical-research.example.org"
   },
   {
    "name": "Victor Medina",
    "role": "Clinical research coordinator",
    "phone": "(305) 555-0117",
    "email": "victor.medina@coral-coast-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0210",
   "INV-0211"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 73,
   "enrolled_per_month": 0.4,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0103",
  "name": "Tropic Shores Children's Hospital",
  "aliases": [],
  "type": "children",
  "focus": [
   "peds"
  ],
  "city_key": "miami",
  "city": "Miami",
  "state": "FL",
  "lat": 25.7617,
  "lng": -80.1918,
  "phone": "(305) 555-0122",
  "staff": [
   {
    "name": "Leila Brandt, RN",
    "role": "Research nurse coordinator",
    "phone": "(305) 555-0168",
    "email": "leila.brandt@tropic-shores-children-s-hospital.example.org"
   },
   {
    "name": "Sofia Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(305) 555-0195",
    "email": "sofia.vasquez@tropic-shores-children-s-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0212",
   "INV-0213"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 65,
   "median_startup_days": 69,
   "enrolled_per_month": 1.2,
   "retention_pct": 91
  }
 },
 {
  "id": "SITE-0104",
  "name": "Trinity Plains Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "kidney"
  ],
  "city_key": "dallas",
  "city": "Dallas",
  "state": "TX",
  "lat": 32.7767,
  "lng": -96.797,
  "phone": "(214) 555-0182",
  "staff": [
   {
    "name": "Claire Han, RN",
    "role": "Research nurse coordinator",
    "phone": "(214) 555-0188",
    "email": "claire.han@trinity-plains-medical-center.example.org"
   },
   {
    "name": "Anika Okonkwo",
    "role": "Clinical research coordinator",
    "phone": "(214) 555-0112",
    "email": "anika.okonkwo@trinity-plains-medical-center.example.org"
   },
   {
    "name": "Noah Novak",
    "role": "Clinical research coordinator",
    "phone": "(214) 555-0131",
    "email": "noah.novak@trinity-plains-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0214",
   "INV-0215",
   "INV-0216",
   "INV-0217"
  ],
  "performance": {
   "trials_3y": 19,
   "participants_3y": 455,
   "median_startup_days": 96,
   "enrolled_per_month": 2.2,
   "retention_pct": 93
  }
 },
 {
  "id": "SITE-0105",
  "name": "Lone Prairie Research Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "mh",
   "neuro"
  ],
  "city_key": "dallas",
  "city": "Dallas",
  "state": "TX",
  "lat": 32.7767,
  "lng": -96.797,
  "phone": "(214) 555-0198",
  "staff": [
   {
    "name": "Carlos Novak, RN",
    "role": "Research nurse coordinator",
    "phone": "(214) 555-0145",
    "email": "carlos.novak@lone-prairie-research-institute.example.org"
   },
   {
    "name": "Victor Herrera",
    "role": "Clinical research coordinator",
    "phone": "(214) 555-0160",
    "email": "victor.herrera@lone-prairie-research-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0218",
   "INV-0219"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 323,
   "median_startup_days": 136,
   "enrolled_per_month": 3.7,
   "retention_pct": 96
  }
 },
 {
  "id": "SITE-0106",
  "name": "Trinity Plains Heart and Lung Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "cardio",
   "resp"
  ],
  "city_key": "dallas",
  "city": "Dallas",
  "state": "TX",
  "lat": 32.7767,
  "lng": -96.797,
  "phone": "(214) 555-0148",
  "staff": [
   {
    "name": "Tess Greene, RN",
    "role": "Research nurse coordinator",
    "phone": "(214) 555-0144",
    "email": "tess.greene@trinity-plains-heart-and-lung-research.example.org"
   },
   {
    "name": "Ethan Brandt",
    "role": "Clinical research coordinator",
    "phone": "(214) 555-0134",
    "email": "ethan.brandt@trinity-plains-heart-and-lung-research.example.org"
   }
  ],
  "investigators": [
   "INV-0220",
   "INV-0221"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 225,
   "median_startup_days": 145,
   "enrolled_per_month": 2.6,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0107",
  "name": "Golden Coast University Hospital",
  "aliases": [
   "Golden Coast Univ. Hospital",
   "GCUH",
   "University Hospital (Golden Coast)"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "neuro",
   "id",
   "immuno"
  ],
  "city_key": "sanfrancisco",
  "city": "San Francisco",
  "state": "CA",
  "lat": 37.7749,
  "lng": -122.4194,
  "phone": "(415) 555-0137",
  "staff": [
   {
    "name": "Miguel Petrov, RN",
    "role": "Research nurse coordinator",
    "phone": "(415) 555-0183",
    "email": "miguel.petrov@golden-coast-university-hospital.example.org"
   },
   {
    "name": "Rosa Watanabe",
    "role": "Clinical research coordinator",
    "phone": "(415) 555-0131",
    "email": "rosa.watanabe@golden-coast-university-hospital.example.org"
   },
   {
    "name": "Aisha Stein",
    "role": "Clinical research coordinator",
    "phone": "(415) 555-0168",
    "email": "aisha.stein@golden-coast-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0222",
   "INV-0223",
   "INV-0224",
   "INV-0225"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 98,
   "median_startup_days": 105,
   "enrolled_per_month": 0.9,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0108",
  "name": "Bayfront Clinical Trials Center",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "phase1",
   "general"
  ],
  "city_key": "sanfrancisco",
  "city": "San Francisco",
  "state": "CA",
  "lat": 37.7749,
  "lng": -122.4194,
  "phone": "(415) 555-0191",
  "staff": [
   {
    "name": "Omar Whitfield, RN",
    "role": "Research nurse coordinator",
    "phone": "(415) 555-0134",
    "email": "omar.whitfield@bayfront-clinical-trials-center.example.org"
   },
   {
    "name": "Kelly Price",
    "role": "Clinical research coordinator",
    "phone": "(415) 555-0186",
    "email": "kelly.price@bayfront-clinical-trials-center.example.org"
   }
  ],
  "investigators": [
   "INV-0226",
   "INV-0227"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 25,
   "median_startup_days": 124,
   "enrolled_per_month": 0.6,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0109",
  "name": "Mission Heights Community Clinic",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "id",
   "mh"
  ],
  "city_key": "sanfrancisco",
  "city": "San Francisco",
  "state": "CA",
  "lat": 37.7749,
  "lng": -122.4194,
  "phone": "(415) 555-0179",
  "staff": [
   {
    "name": "Dana Price, RN",
    "role": "Research nurse coordinator",
    "phone": "(415) 555-0193",
    "email": "dana.price@mission-heights-community-clinic.example.org"
   },
   {
    "name": "Wei Greene",
    "role": "Clinical research coordinator",
    "phone": "(415) 555-0105",
    "email": "wei.greene@mission-heights-community-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0228",
   "INV-0229"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 238,
   "median_startup_days": 151,
   "enrolled_per_month": 2.8,
   "retention_pct": 89
  }
 },
 {
  "id": "SITE-0110",
  "name": "Great Lakes University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "kidney"
  ],
  "city_key": "detroit",
  "city": "Detroit",
  "state": "MI",
  "lat": 42.3314,
  "lng": -83.0458,
  "phone": "(313) 555-0118",
  "staff": [
   {
    "name": "Rosa Romero, RN",
    "role": "Research nurse coordinator",
    "phone": "(313) 555-0150",
    "email": "rosa.romero@great-lakes-university-medical-center.example.org"
   },
   {
    "name": "Sara Russo",
    "role": "Clinical research coordinator",
    "phone": "(313) 555-0115",
    "email": "sara.russo@great-lakes-university-medical-center.example.org"
   },
   {
    "name": "Imani Olafsen",
    "role": "Clinical research coordinator",
    "phone": "(313) 555-0120",
    "email": "imani.olafsen@great-lakes-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0230",
   "INV-0231",
   "INV-0232",
   "INV-0233"
  ],
  "performance": {
   "trials_3y": 13,
   "participants_3y": 654,
   "median_startup_days": 68,
   "enrolled_per_month": 4.6,
   "retention_pct": 79
  }
 },
 {
  "id": "SITE-0111",
  "name": "Motor City Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "resp",
   "immuno"
  ],
  "city_key": "detroit",
  "city": "Detroit",
  "state": "MI",
  "lat": 42.3314,
  "lng": -83.0458,
  "phone": "(313) 555-0184",
  "staff": [
   {
    "name": "Kenji Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(313) 555-0108",
    "email": "kenji.whitaker@motor-city-clinical-research.example.org"
   },
   {
    "name": "Jamal Reyes",
    "role": "Clinical research coordinator",
    "phone": "(313) 555-0159",
    "email": "jamal.reyes@motor-city-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0234",
   "INV-0235"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 72,
   "median_startup_days": 103,
   "enrolled_per_month": 3.3,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0112",
  "name": "High Desert University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "neuro",
   "peds"
  ],
  "city_key": "saltlake",
  "city": "Salt Lake City",
  "state": "UT",
  "lat": 40.7608,
  "lng": -111.891,
  "phone": "(801) 555-0148",
  "staff": [
   {
    "name": "Yuki Reyes, RN",
    "role": "Research nurse coordinator",
    "phone": "(801) 555-0159",
    "email": "yuki.reyes@high-desert-university-hospital.example.org"
   },
   {
    "name": "Priya Whitfield",
    "role": "Clinical research coordinator",
    "phone": "(801) 555-0101",
    "email": "priya.whitfield@high-desert-university-hospital.example.org"
   },
   {
    "name": "Nora Feld",
    "role": "Clinical research coordinator",
    "phone": "(801) 555-0136",
    "email": "nora.feld@high-desert-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0236",
   "INV-0237",
   "INV-0238",
   "INV-0239"
  ],
  "performance": {
   "trials_3y": 8,
   "participants_3y": 123,
   "median_startup_days": 157,
   "enrolled_per_month": 1.4,
   "retention_pct": 76
  }
 },
 {
  "id": "SITE-0113",
  "name": "Canyon View Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "mh",
   "immuno"
  ],
  "city_key": "saltlake",
  "city": "Salt Lake City",
  "state": "UT",
  "lat": 40.7608,
  "lng": -111.891,
  "phone": "(801) 555-0105",
  "staff": [
   {
    "name": "Anika Kessler, RN",
    "role": "Research nurse coordinator",
    "phone": "(801) 555-0170",
    "email": "anika.kessler@canyon-view-clinical-research.example.org"
   },
   {
    "name": "Leila Lindqvist",
    "role": "Clinical research coordinator",
    "phone": "(801) 555-0157",
    "email": "leila.lindqvist@canyon-view-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0240",
   "INV-0241"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 92,
   "enrolled_per_month": 0.4,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0114",
  "name": "Three Rivers Academic Medical Center",
  "aliases": [
   "Three Rivers AMC",
   "Three Rivers Medical Center"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro",
   "resp"
  ],
  "city_key": "pittsburgh",
  "city": "Pittsburgh",
  "state": "PA",
  "lat": 40.4406,
  "lng": -79.9959,
  "phone": "(412) 555-0169",
  "staff": [
   {
    "name": "Gabriela Ruiz, RN",
    "role": "Research nurse coordinator",
    "phone": "(412) 555-0141",
    "email": "gabriela.ruiz@three-rivers-academic-medical-center.example.org"
   },
   {
    "name": "Yuki Brandt",
    "role": "Clinical research coordinator",
    "phone": "(412) 555-0198",
    "email": "yuki.brandt@three-rivers-academic-medical-center.example.org"
   },
   {
    "name": "Darius Kowalczyk",
    "role": "Clinical research coordinator",
    "phone": "(412) 555-0190",
    "email": "darius.kowalczyk@three-rivers-academic-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0242",
   "INV-0243",
   "INV-0244",
   "INV-0245"
  ],
  "performance": {
   "trials_3y": 16,
   "participants_3y": 486,
   "median_startup_days": 70,
   "enrolled_per_month": 2.8,
   "retention_pct": 91
  }
 },
 {
  "id": "SITE-0115",
  "name": "Steel Valley Research Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "mh",
   "immuno"
  ],
  "city_key": "pittsburgh",
  "city": "Pittsburgh",
  "state": "PA",
  "lat": 40.4406,
  "lng": -79.9959,
  "phone": "(412) 555-0144",
  "staff": [
   {
    "name": "Tamara Delgado, RN",
    "role": "Research nurse coordinator",
    "phone": "(412) 555-0171",
    "email": "tamara.delgado@steel-valley-research-clinic.example.org"
   },
   {
    "name": "Brian Rossi",
    "role": "Clinical research coordinator",
    "phone": "(412) 555-0166",
    "email": "brian.rossi@steel-valley-research-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0246",
   "INV-0247"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 26,
   "median_startup_days": 136,
   "enrolled_per_month": 1.2,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0116",
  "name": "Rose City University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "neuro",
   "id"
  ],
  "city_key": "portland",
  "city": "Portland",
  "state": "OR",
  "lat": 45.5152,
  "lng": -122.6784,
  "phone": "(503) 555-0121",
  "staff": [
   {
    "name": "Andre Dunn, RN",
    "role": "Research nurse coordinator",
    "phone": "(503) 555-0191",
    "email": "andre.dunn@rose-city-university-hospital.example.org"
   },
   {
    "name": "Dana Novak",
    "role": "Clinical research coordinator",
    "phone": "(503) 555-0183",
    "email": "dana.novak@rose-city-university-hospital.example.org"
   },
   {
    "name": "Rachel Okonkwo",
    "role": "Clinical research coordinator",
    "phone": "(503) 555-0129",
    "email": "rachel.okonkwo@rose-city-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0248",
   "INV-0249",
   "INV-0250",
   "INV-0251"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 106,
   "enrolled_per_month": 0.4,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0117",
  "name": "Columbia Gorge Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "resp",
   "mh"
  ],
  "city_key": "portland",
  "city": "Portland",
  "state": "OR",
  "lat": 45.5152,
  "lng": -122.6784,
  "phone": "(503) 555-0127",
  "staff": [
   {
    "name": "Monique Dunn, RN",
    "role": "Research nurse coordinator",
    "phone": "(503) 555-0193",
    "email": "monique.dunn@columbia-gorge-clinical-research.example.org"
   },
   {
    "name": "Monique Lindgren",
    "role": "Clinical research coordinator",
    "phone": "(503) 555-0100",
    "email": "monique.lindgren@columbia-gorge-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0252",
   "INV-0253"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 81,
   "enrolled_per_month": 0.4,
   "retention_pct": 77
  }
 },
 {
  "id": "SITE-0118",
  "name": "Gateway University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro",
   "kidney"
  ],
  "city_key": "stlouis",
  "city": "St. Louis",
  "state": "MO",
  "lat": 38.627,
  "lng": -90.1994,
  "phone": "(314) 555-0167",
  "staff": [
   {
    "name": "Mei Kim, RN",
    "role": "Research nurse coordinator",
    "phone": "(314) 555-0186",
    "email": "mei.kim@gateway-university-medical-center.example.org"
   },
   {
    "name": "Jordan Herrera",
    "role": "Clinical research coordinator",
    "phone": "(314) 555-0107",
    "email": "jordan.herrera@gateway-university-medical-center.example.org"
   },
   {
    "name": "Miguel Whitfield",
    "role": "Clinical research coordinator",
    "phone": "(314) 555-0121",
    "email": "miguel.whitfield@gateway-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0254",
   "INV-0255",
   "INV-0256",
   "INV-0257"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 74,
   "median_startup_days": 104,
   "enrolled_per_month": 2.3,
   "retention_pct": 89
  }
 },
 {
  "id": "SITE-0119",
  "name": "Mississippi Bend Research Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "immuno",
   "id"
  ],
  "city_key": "stlouis",
  "city": "St. Louis",
  "state": "MO",
  "lat": 38.627,
  "lng": -90.1994,
  "phone": "(314) 555-0161",
  "staff": [
   {
    "name": "Molly Ruiz, RN",
    "role": "Research nurse coordinator",
    "phone": "(314) 555-0134",
    "email": "molly.ruiz@mississippi-bend-research-clinic.example.org"
   },
   {
    "name": "Jamal Jensen",
    "role": "Clinical research coordinator",
    "phone": "(314) 555-0198",
    "email": "jamal.jensen@mississippi-bend-research-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0258",
   "INV-0259"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 247,
   "median_startup_days": 137,
   "enrolled_per_month": 2.3,
   "retention_pct": 96
  }
 },
 {
  "id": "SITE-0120",
  "name": "Carolina Pines University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "id",
   "peds"
  ],
  "city_key": "raleigh",
  "city": "Raleigh",
  "state": "NC",
  "lat": 35.7796,
  "lng": -78.6382,
  "phone": "(919) 555-0107",
  "staff": [
   {
    "name": "Rachel Lindgren, RN",
    "role": "Research nurse coordinator",
    "phone": "(919) 555-0109",
    "email": "rachel.lindgren@carolina-pines-university-hospital.example.org"
   },
   {
    "name": "Noah Rossi",
    "role": "Clinical research coordinator",
    "phone": "(919) 555-0180",
    "email": "noah.rossi@carolina-pines-university-hospital.example.org"
   },
   {
    "name": "Hannah Silva",
    "role": "Clinical research coordinator",
    "phone": "(919) 555-0197",
    "email": "hannah.silva@carolina-pines-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0260",
   "INV-0261",
   "INV-0262",
   "INV-0263"
  ],
  "performance": {
   "trials_3y": 18,
   "participants_3y": 730,
   "median_startup_days": 77,
   "enrolled_per_month": 3,
   "retention_pct": 75
  }
 },
 {
  "id": "SITE-0121",
  "name": "Oak City Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "mh",
   "resp"
  ],
  "city_key": "raleigh",
  "city": "Raleigh",
  "state": "NC",
  "lat": 35.7796,
  "lng": -78.6382,
  "phone": "(919) 555-0194",
  "staff": [
   {
    "name": "Derek Mbeki, RN",
    "role": "Research nurse coordinator",
    "phone": "(919) 555-0188",
    "email": "derek.mbeki@oak-city-clinical-research.example.org"
   },
   {
    "name": "Leila Feld",
    "role": "Clinical research coordinator",
    "phone": "(919) 555-0181",
    "email": "leila.feld@oak-city-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0264",
   "INV-0265"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 142,
   "median_startup_days": 67,
   "enrolled_per_month": 3.5,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0122",
  "name": "Chesapeake University Medical Center",
  "aliases": [
   "Chesapeake Univ Med Ctr",
   "CUMC"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "id",
   "neuro",
   "peds"
  ],
  "city_key": "baltimore",
  "city": "Baltimore",
  "state": "MD",
  "lat": 39.2904,
  "lng": -76.6122,
  "phone": "(410) 555-0195",
  "staff": [
   {
    "name": "Darius Haddad, RN",
    "role": "Research nurse coordinator",
    "phone": "(410) 555-0189",
    "email": "darius.haddad@chesapeake-university-medical-center.example.org"
   },
   {
    "name": "Rosa Lindholm",
    "role": "Clinical research coordinator",
    "phone": "(410) 555-0133",
    "email": "rosa.lindholm@chesapeake-university-medical-center.example.org"
   },
   {
    "name": "Wei Pike",
    "role": "Clinical research coordinator",
    "phone": "(410) 555-0192",
    "email": "wei.pike@chesapeake-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0266",
   "INV-0267",
   "INV-0268",
   "INV-0269"
  ],
  "performance": {
   "trials_3y": 16,
   "participants_3y": 434,
   "median_startup_days": 96,
   "enrolled_per_month": 2,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0123",
  "name": "Harbor East Research Clinic",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "mh",
   "id",
   "metab"
  ],
  "city_key": "baltimore",
  "city": "Baltimore",
  "state": "MD",
  "lat": 39.2904,
  "lng": -76.6122,
  "phone": "(410) 555-0141",
  "staff": [
   {
    "name": "Elena Olafsen, RN",
    "role": "Research nurse coordinator",
    "phone": "(410) 555-0199",
    "email": "elena.olafsen@harbor-east-research-clinic.example.org"
   },
   {
    "name": "Claire Ortega",
    "role": "Clinical research coordinator",
    "phone": "(410) 555-0106",
    "email": "claire.ortega@harbor-east-research-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0270",
   "INV-0271"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 105,
   "enrolled_per_month": 0.7,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0124",
  "name": "Capital District Research Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "id"
  ],
  "city_key": "washington",
  "city": "Washington",
  "state": "DC",
  "lat": 38.9072,
  "lng": -77.0369,
  "phone": "(202) 555-0168",
  "staff": [
   {
    "name": "Miguel Hart, RN",
    "role": "Research nurse coordinator",
    "phone": "(202) 555-0194",
    "email": "miguel.hart@capital-district-research-hospital.example.org"
   },
   {
    "name": "Tamara Alvarez",
    "role": "Clinical research coordinator",
    "phone": "(202) 555-0186",
    "email": "tamara.alvarez@capital-district-research-hospital.example.org"
   },
   {
    "name": "Priya Greene",
    "role": "Clinical research coordinator",
    "phone": "(202) 555-0175",
    "email": "priya.greene@capital-district-research-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0272",
   "INV-0273",
   "INV-0274",
   "INV-0275"
  ],
  "performance": {
   "trials_3y": 19,
   "participants_3y": 306,
   "median_startup_days": 77,
   "enrolled_per_month": 1.2,
   "retention_pct": 72
  }
 },
 {
  "id": "SITE-0125",
  "name": "Potomac Valley Clinical Trials Unit",
  "aliases": [],
  "type": "phase1",
  "focus": [
   "phase1",
   "general"
  ],
  "city_key": "washington",
  "city": "Washington",
  "state": "DC",
  "lat": 38.9072,
  "lng": -77.0369,
  "phone": "(202) 555-0126",
  "staff": [
   {
    "name": "Sara Hart, RN",
    "role": "Research nurse coordinator",
    "phone": "(202) 555-0103",
    "email": "sara.hart@potomac-valley-clinical-trials-unit.example.org"
   },
   {
    "name": "Mateo Pike",
    "role": "Clinical research coordinator",
    "phone": "(202) 555-0140",
    "email": "mateo.pike@potomac-valley-clinical-trials-unit.example.org"
   }
  ],
  "investigators": [
   "INV-0276",
   "INV-0277"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 51,
   "enrolled_per_month": 0.7,
   "retention_pct": 95
  }
 },
 {
  "id": "SITE-0126",
  "name": "Capital District Veterans Research Center",
  "aliases": [],
  "type": "veterans",
  "focus": [
   "mh",
   "general",
   "cardio"
  ],
  "city_key": "washington",
  "city": "Washington",
  "state": "DC",
  "lat": 38.9072,
  "lng": -77.0369,
  "phone": "(202) 555-0123",
  "staff": [
   {
    "name": "Mei Ortega, RN",
    "role": "Research nurse coordinator",
    "phone": "(202) 555-0144",
    "email": "mei.ortega@capital-district-veterans-research-center.example.org"
   },
   {
    "name": "Brian Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(202) 555-0102",
    "email": "brian.vasquez@capital-district-veterans-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0278",
   "INV-0279"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 303,
   "median_startup_days": 63,
   "enrolled_per_month": 2.5,
   "retention_pct": 96
  }
 },
 {
  "id": "SITE-0127",
  "name": "Mission Bay Medical Research Institute",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "immuno",
   "neuro"
  ],
  "city_key": "sandiego",
  "city": "San Diego",
  "state": "CA",
  "lat": 32.7157,
  "lng": -117.1611,
  "phone": "(619) 555-0163",
  "staff": [
   {
    "name": "Nora Russo, RN",
    "role": "Research nurse coordinator",
    "phone": "(619) 555-0179",
    "email": "nora.russo@mission-bay-medical-research-institute.example.org"
   },
   {
    "name": "Dana Watanabe",
    "role": "Clinical research coordinator",
    "phone": "(619) 555-0199",
    "email": "dana.watanabe@mission-bay-medical-research-institute.example.org"
   },
   {
    "name": "Owen Ruiz",
    "role": "Clinical research coordinator",
    "phone": "(619) 555-0166",
    "email": "owen.ruiz@mission-bay-medical-research-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0280",
   "INV-0281",
   "INV-0282",
   "INV-0283"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 13,
   "median_startup_days": 88,
   "enrolled_per_month": 0.7,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0128",
  "name": "Sunset Cliffs Community Clinic",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "metab",
   "mh"
  ],
  "city_key": "sandiego",
  "city": "San Diego",
  "state": "CA",
  "lat": 32.7157,
  "lng": -117.1611,
  "phone": "(619) 555-0132",
  "staff": [
   {
    "name": "Dana Jensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(619) 555-0158",
    "email": "dana.jensen@sunset-cliffs-community-clinic.example.org"
   },
   {
    "name": "Tess Hollis",
    "role": "Clinical research coordinator",
    "phone": "(619) 555-0110",
    "email": "tess.hollis@sunset-cliffs-community-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0284",
   "INV-0285"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 144,
   "median_startup_days": 62,
   "enrolled_per_month": 2.1,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0129",
  "name": "Erie Shore University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "onc",
   "neuro",
   "kidney"
  ],
  "city_key": "cleveland",
  "city": "Cleveland",
  "state": "OH",
  "lat": 41.4993,
  "lng": -81.6944,
  "phone": "(216) 555-0177",
  "staff": [
   {
    "name": "Rachel Jensen, RN",
    "role": "Research nurse coordinator",
    "phone": "(216) 555-0181",
    "email": "rachel.jensen@erie-shore-university-hospital.example.org"
   },
   {
    "name": "Kwame Medina",
    "role": "Clinical research coordinator",
    "phone": "(216) 555-0100",
    "email": "kwame.medina@erie-shore-university-hospital.example.org"
   },
   {
    "name": "Andre Kowalski",
    "role": "Clinical research coordinator",
    "phone": "(216) 555-0183",
    "email": "andre.kowalski@erie-shore-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0286",
   "INV-0287",
   "INV-0288",
   "INV-0289"
  ],
  "performance": {
   "trials_3y": 13,
   "participants_3y": 731,
   "median_startup_days": 143,
   "enrolled_per_month": 4.1,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0130",
  "name": "Cuyahoga Valley Research Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "resp",
   "immuno",
   "metab"
  ],
  "city_key": "cleveland",
  "city": "Cleveland",
  "state": "OH",
  "lat": 41.4993,
  "lng": -81.6944,
  "phone": "(216) 555-0152",
  "staff": [
   {
    "name": "Priya Whitaker, RN",
    "role": "Research nurse coordinator",
    "phone": "(216) 555-0166",
    "email": "priya.whitaker@cuyahoga-valley-research-center.example.org"
   },
   {
    "name": "Ellen Whitaker",
    "role": "Clinical research coordinator",
    "phone": "(216) 555-0135",
    "email": "ellen.whitaker@cuyahoga-valley-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0290",
   "INV-0291"
  ],
  "performance": {
   "trials_3y": 7,
   "participants_3y": 253,
   "median_startup_days": 155,
   "enrolled_per_month": 3.4,
   "retention_pct": 85
  }
 },
 {
  "id": "SITE-0131",
  "name": "Scioto Valley Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "peds"
  ],
  "city_key": "columbus",
  "city": "Columbus",
  "state": "OH",
  "lat": 39.9612,
  "lng": -82.9988,
  "phone": "(614) 555-0194",
  "staff": [
   {
    "name": "Anika Fitzgerald, RN",
    "role": "Research nurse coordinator",
    "phone": "(614) 555-0175",
    "email": "anika.fitzgerald@scioto-valley-medical-center.example.org"
   },
   {
    "name": "Aisha Castellanos",
    "role": "Clinical research coordinator",
    "phone": "(614) 555-0195",
    "email": "aisha.castellanos@scioto-valley-medical-center.example.org"
   },
   {
    "name": "Laura Halvorsen",
    "role": "Clinical research coordinator",
    "phone": "(614) 555-0161",
    "email": "laura.halvorsen@scioto-valley-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0292",
   "INV-0293",
   "INV-0294",
   "INV-0295"
  ],
  "performance": {
   "trials_3y": 19,
   "participants_3y": 525,
   "median_startup_days": 126,
   "enrolled_per_month": 2.6,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0132",
  "name": "Scioto River Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "mh",
   "metab",
   "immuno"
  ],
  "city_key": "columbus",
  "city": "Columbus",
  "state": "OH",
  "lat": 39.9612,
  "lng": -82.9988,
  "phone": "(614) 555-0183",
  "staff": [
   {
    "name": "Priya Delgado, RN",
    "role": "Research nurse coordinator",
    "phone": "(614) 555-0115",
    "email": "priya.delgado@scioto-river-clinical-research.example.org"
   },
   {
    "name": "Leah Tanaka",
    "role": "Clinical research coordinator",
    "phone": "(614) 555-0158",
    "email": "leah.tanaka@scioto-river-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0296",
   "INV-0297"
  ],
  "performance": {
   "trials_3y": 9,
   "participants_3y": 296,
   "median_startup_days": 100,
   "enrolled_per_month": 3.1,
   "retention_pct": 80
  }
 },
 {
  "id": "SITE-0133",
  "name": "Bayshore Palms Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro"
  ],
  "city_key": "tampa",
  "city": "Tampa",
  "state": "FL",
  "lat": 27.9506,
  "lng": -82.4572,
  "phone": "(813) 555-0127",
  "staff": [
   {
    "name": "Tess Dubois, RN",
    "role": "Research nurse coordinator",
    "phone": "(813) 555-0191",
    "email": "tess.dubois@bayshore-palms-medical-center.example.org"
   },
   {
    "name": "Ellen Price",
    "role": "Clinical research coordinator",
    "phone": "(813) 555-0184",
    "email": "ellen.price@bayshore-palms-medical-center.example.org"
   },
   {
    "name": "Wei Reyes",
    "role": "Clinical research coordinator",
    "phone": "(813) 555-0114",
    "email": "wei.reyes@bayshore-palms-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0298",
   "INV-0299",
   "INV-0300",
   "INV-0301"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 63,
   "enrolled_per_month": 0.4,
   "retention_pct": 83
  }
 },
 {
  "id": "SITE-0134",
  "name": "Pelican Coast Research Institute",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "resp",
   "immuno",
   "id"
  ],
  "city_key": "tampa",
  "city": "Tampa",
  "state": "FL",
  "lat": 27.9506,
  "lng": -82.4572,
  "phone": "(813) 555-0141",
  "staff": [
   {
    "name": "Marcus Okonkwo, RN",
    "role": "Research nurse coordinator",
    "phone": "(813) 555-0151",
    "email": "marcus.okonkwo@pelican-coast-research-institute.example.org"
   },
   {
    "name": "Priya Natarajan",
    "role": "Clinical research coordinator",
    "phone": "(813) 555-0109",
    "email": "priya.natarajan@pelican-coast-research-institute.example.org"
   }
  ],
  "investigators": [
   "INV-0302",
   "INV-0303"
  ],
  "performance": {
   "trials_3y": 2,
   "participants_3y": 7,
   "median_startup_days": 78,
   "enrolled_per_month": 0.4,
   "retention_pct": 80
  }
 },
 {
  "id": "SITE-0135",
  "name": "Sandia Foothills Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "id",
   "kidney"
  ],
  "city_key": "albuquerque",
  "city": "Albuquerque",
  "state": "NM",
  "lat": 35.0844,
  "lng": -106.6504,
  "phone": "(505) 555-0165",
  "staff": [
   {
    "name": "Fatima Ward, RN",
    "role": "Research nurse coordinator",
    "phone": "(505) 555-0139",
    "email": "fatima.ward@sandia-foothills-medical-center.example.org"
   },
   {
    "name": "Victor Yamada",
    "role": "Clinical research coordinator",
    "phone": "(505) 555-0144",
    "email": "victor.yamada@sandia-foothills-medical-center.example.org"
   },
   {
    "name": "Rebecca Brooks",
    "role": "Clinical research coordinator",
    "phone": "(505) 555-0148",
    "email": "rebecca.brooks@sandia-foothills-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0304",
   "INV-0305",
   "INV-0306",
   "INV-0307"
  ],
  "performance": {
   "trials_3y": 11,
   "participants_3y": 209,
   "median_startup_days": 94,
   "enrolled_per_month": 1.8,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0136",
  "name": "High Mesa Clinical Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "general",
   "metab",
   "mh",
   "resp"
  ],
  "city_key": "albuquerque",
  "city": "Albuquerque",
  "state": "NM",
  "lat": 35.0844,
  "lng": -106.6504,
  "phone": "(505) 555-0119",
  "staff": [
   {
    "name": "Anthony Okonkwo, RN",
    "role": "Research nurse coordinator",
    "phone": "(505) 555-0141",
    "email": "anthony.okonkwo@high-mesa-clinical-research.example.org"
   },
   {
    "name": "Sofia Romero",
    "role": "Clinical research coordinator",
    "phone": "(505) 555-0133",
    "email": "sofia.romero@high-mesa-clinical-research.example.org"
   }
  ],
  "investigators": [
   "INV-0308",
   "INV-0309"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 131,
   "median_startup_days": 89,
   "enrolled_per_month": 2.5,
   "retention_pct": 92
  }
 },
 {
  "id": "SITE-0137",
  "name": "Platte River General Hospital",
  "aliases": [],
  "type": "community",
  "focus": [
   "general",
   "cardio",
   "resp",
   "kidney",
   "immuno"
  ],
  "city_key": "omaha",
  "city": "Omaha",
  "state": "NE",
  "lat": 41.2565,
  "lng": -95.9345,
  "phone": "(402) 555-0190",
  "staff": [
   {
    "name": "Andre Price, RN",
    "role": "Research nurse coordinator",
    "phone": "(402) 555-0140",
    "email": "andre.price@platte-river-general-hospital.example.org"
   },
   {
    "name": "Andre Russo",
    "role": "Clinical research coordinator",
    "phone": "(402) 555-0117",
    "email": "andre.russo@platte-river-general-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0310",
   "INV-0311"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 233,
   "median_startup_days": 87,
   "enrolled_per_month": 3.7,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0138",
  "name": "Lakeshore University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "neuro",
   "immuno",
   "id",
   "kidney"
  ],
  "city_key": "chicago",
  "city": "Chicago",
  "state": "IL",
  "lat": 41.8781,
  "lng": -87.6298,
  "phone": "(312) 555-0116",
  "staff": [
   {
    "name": "Irene Hart, RN",
    "role": "Research nurse coordinator",
    "phone": "(312) 555-0155",
    "email": "irene.hart@lakeshore-university-medical-center.example.org"
   },
   {
    "name": "Owen Silva",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0126",
    "email": "owen.silva@lakeshore-university-medical-center.example.org"
   },
   {
    "name": "Rebecca Banerjee",
    "role": "Clinical research coordinator",
    "phone": "(312) 555-0132",
    "email": "rebecca.banerjee@lakeshore-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0312",
   "INV-0313",
   "INV-0314",
   "INV-0315"
  ],
  "performance": {
   "trials_3y": 5,
   "participants_3y": 130,
   "median_startup_days": 55,
   "enrolled_per_month": 2.4,
   "retention_pct": 78
  }
 },
 {
  "id": "SITE-0139",
  "name": "Gulf Coast University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "neuro",
   "immuno",
   "kidney",
   "resp"
  ],
  "city_key": "houston",
  "city": "Houston",
  "state": "TX",
  "lat": 29.7604,
  "lng": -95.3698,
  "phone": "(713) 555-0129",
  "staff": [
   {
    "name": "Sofia Brandt, RN",
    "role": "Research nurse coordinator",
    "phone": "(713) 555-0147",
    "email": "sofia.brandt@gulf-coast-university-hospital.example.org"
   },
   {
    "name": "Sara Chen",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0177",
    "email": "sara.chen@gulf-coast-university-hospital.example.org"
   },
   {
    "name": "Samuel Whitfield",
    "role": "Clinical research coordinator",
    "phone": "(713) 555-0180",
    "email": "samuel.whitfield@gulf-coast-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0316",
   "INV-0317",
   "INV-0318",
   "INV-0319"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 169,
   "median_startup_days": 77,
   "enrolled_per_month": 3.9,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0140",
  "name": "Commonwealth General Hospital",
  "aliases": [
   "Commonwealth General",
   "CGH",
   "Commonwealth Gen. Hosp."
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "neuro",
   "immuno",
   "kidney",
   "resp",
   "id"
  ],
  "city_key": "boston",
  "city": "Boston",
  "state": "MA",
  "lat": 42.3601,
  "lng": -71.0589,
  "phone": "(617) 555-0134",
  "staff": [
   {
    "name": "Noah Castellanos, RN",
    "role": "Research nurse coordinator",
    "phone": "(617) 555-0152",
    "email": "noah.castellanos@commonwealth-general-hospital.example.org"
   },
   {
    "name": "Mateo Chen",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0109",
    "email": "mateo.chen@commonwealth-general-hospital.example.org"
   },
   {
    "name": "Miguel Jensen",
    "role": "Clinical research coordinator",
    "phone": "(617) 555-0156",
    "email": "miguel.jensen@commonwealth-general-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0320",
   "INV-0321",
   "INV-0322",
   "INV-0323"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 489,
   "median_startup_days": 83,
   "enrolled_per_month": 3.5,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0141",
  "name": "Desert Sky University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "kidney",
   "resp",
   "immuno"
  ],
  "city_key": "phoenix",
  "city": "Phoenix",
  "state": "AZ",
  "lat": 33.4484,
  "lng": -112.074,
  "phone": "(602) 555-0138",
  "staff": [
   {
    "name": "Tess Silva, RN",
    "role": "Research nurse coordinator",
    "phone": "(602) 555-0158",
    "email": "tess.silva@desert-sky-university-medical-center.example.org"
   },
   {
    "name": "Dana Mbeki",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0154",
    "email": "dana.mbeki@desert-sky-university-medical-center.example.org"
   },
   {
    "name": "Sofia Ortega",
    "role": "Clinical research coordinator",
    "phone": "(602) 555-0135",
    "email": "sofia.ortega@desert-sky-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0324",
   "INV-0325",
   "INV-0326",
   "INV-0327"
  ],
  "performance": {
   "trials_3y": 21,
   "participants_3y": 437,
   "median_startup_days": 61,
   "enrolled_per_month": 2.6,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0142",
  "name": "Northfield Clinic",
  "aliases": [
   "The Northfield Clinic",
   "Northfield Clinic Rochester",
   "Northfield Clinic Foundation"
  ],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "immuno",
   "kidney",
   "resp",
   "metab",
   "neuro"
  ],
  "city_key": "rochester",
  "city": "Rochester",
  "state": "MN",
  "lat": 44.0121,
  "lng": -92.4802,
  "phone": "(507) 555-0108",
  "staff": [
   {
    "name": "Tyler Romero, RN",
    "role": "Research nurse coordinator",
    "phone": "(507) 555-0101",
    "email": "tyler.romero@northfield-clinic.example.org"
   },
   {
    "name": "Sara Lopez",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0132",
    "email": "sara.lopez@northfield-clinic.example.org"
   },
   {
    "name": "Claire Yamada",
    "role": "Clinical research coordinator",
    "phone": "(507) 555-0162",
    "email": "claire.yamada@northfield-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0328",
   "INV-0329",
   "INV-0330",
   "INV-0331"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 150,
   "enrolled_per_month": 0.7,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0143",
  "name": "Front Range University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "immuno",
   "kidney",
   "id"
  ],
  "city_key": "denver",
  "city": "Denver",
  "state": "CO",
  "lat": 39.7392,
  "lng": -104.9903,
  "phone": "(303) 555-0165",
  "staff": [
   {
    "name": "Felix Dunn, RN",
    "role": "Research nurse coordinator",
    "phone": "(303) 555-0133",
    "email": "felix.dunn@front-range-university-hospital.example.org"
   },
   {
    "name": "Rebecca Alvarez",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0193",
    "email": "rebecca.alvarez@front-range-university-hospital.example.org"
   },
   {
    "name": "Molly Brandt",
    "role": "Clinical research coordinator",
    "phone": "(303) 555-0152",
    "email": "molly.brandt@front-range-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0332",
   "INV-0333",
   "INV-0334",
   "INV-0335"
  ],
  "performance": {
   "trials_3y": 12,
   "participants_3y": 234,
   "median_startup_days": 77,
   "enrolled_per_month": 1.4,
   "retention_pct": 74
  }
 },
 {
  "id": "SITE-0144",
  "name": "Cascade University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "immuno",
   "resp",
   "id",
   "mh"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0102",
  "staff": [
   {
    "name": "Marcus Haddad, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0146",
    "email": "marcus.haddad@cascade-university-medical-center.example.org"
   },
   {
    "name": "Gabriela Petrov",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0108",
    "email": "gabriela.petrov@cascade-university-medical-center.example.org"
   },
   {
    "name": "Marcus Medina",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0130",
    "email": "marcus.medina@cascade-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0336",
   "INV-0337",
   "INV-0338",
   "INV-0339"
  ],
  "performance": {
   "trials_3y": 18,
   "participants_3y": 850,
   "median_startup_days": 156,
   "enrolled_per_month": 3.4,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0145",
  "name": "Gotham General Hospital",
  "aliases": [
   "Gotham General",
   "GGH"
  ],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "kidney",
   "resp",
   "immuno"
  ],
  "city_key": "newyork",
  "city": "New York",
  "state": "NY",
  "lat": 40.7128,
  "lng": -74.006,
  "phone": "(212) 555-0186",
  "staff": [
   {
    "name": "Anika Russo, RN",
    "role": "Research nurse coordinator",
    "phone": "(212) 555-0123",
    "email": "anika.russo@gotham-general-hospital.example.org"
   },
   {
    "name": "Jordan Alvarez",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0176",
    "email": "jordan.alvarez@gotham-general-hospital.example.org"
   },
   {
    "name": "Luis Ortega",
    "role": "Clinical research coordinator",
    "phone": "(212) 555-0158",
    "email": "luis.ortega@gotham-general-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0340",
   "INV-0341",
   "INV-0342",
   "INV-0343"
  ],
  "performance": {
   "trials_3y": 22,
   "participants_3y": 1254,
   "median_startup_days": 150,
   "enrolled_per_month": 4.1,
   "retention_pct": 88
  }
 },
 {
  "id": "SITE-0146",
  "name": "Peachtree University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "kidney",
   "resp",
   "immuno",
   "peds"
  ],
  "city_key": "atlanta",
  "city": "Atlanta",
  "state": "GA",
  "lat": 33.749,
  "lng": -84.388,
  "phone": "(404) 555-0113",
  "staff": [
   {
    "name": "Irene Rossi, RN",
    "role": "Research nurse coordinator",
    "phone": "(404) 555-0166",
    "email": "irene.rossi@peachtree-university-hospital.example.org"
   },
   {
    "name": "Anika Kowalski",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0142",
    "email": "anika.kowalski@peachtree-university-hospital.example.org"
   },
   {
    "name": "Dana Cole",
    "role": "Clinical research coordinator",
    "phone": "(404) 555-0100",
    "email": "dana.cole@peachtree-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0344",
   "INV-0345",
   "INV-0346",
   "INV-0347"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 470,
   "median_startup_days": 146,
   "enrolled_per_month": 3.4,
   "retention_pct": 73
  }
 },
 {
  "id": "SITE-0147",
  "name": "Twin Rivers University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "cardio",
   "neuro",
   "immuno",
   "kidney",
   "mh"
  ],
  "city_key": "minneapolis",
  "city": "Minneapolis",
  "state": "MN",
  "lat": 44.9778,
  "lng": -93.265,
  "phone": "(612) 555-0123",
  "staff": [
   {
    "name": "Elena Carter, RN",
    "role": "Research nurse coordinator",
    "phone": "(612) 555-0132",
    "email": "elena.carter@twin-rivers-university-medical-center.example.org"
   },
   {
    "name": "Sara Castellanos",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0155",
    "email": "sara.castellanos@twin-rivers-university-medical-center.example.org"
   },
   {
    "name": "Lena Ruiz",
    "role": "Clinical research coordinator",
    "phone": "(612) 555-0120",
    "email": "lena.ruiz@twin-rivers-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0348",
   "INV-0349",
   "INV-0350",
   "INV-0351"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 249,
   "median_startup_days": 85,
   "enrolled_per_month": 1.8,
   "retention_pct": 73
  }
 },
 {
  "id": "SITE-0148",
  "name": "Cumberland University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "neuro",
   "immuno",
   "id"
  ],
  "city_key": "nashville",
  "city": "Nashville",
  "state": "TN",
  "lat": 36.1627,
  "lng": -86.7816,
  "phone": "(615) 555-0139",
  "staff": [
   {
    "name": "Sofia Feld, RN",
    "role": "Research nurse coordinator",
    "phone": "(615) 555-0176",
    "email": "sofia.feld@cumberland-university-medical-center.example.org"
   },
   {
    "name": "Elena Abara",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0139",
    "email": "elena.abara@cumberland-university-medical-center.example.org"
   },
   {
    "name": "Rebecca Ortega",
    "role": "Clinical research coordinator",
    "phone": "(615) 555-0114",
    "email": "rebecca.ortega@cumberland-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0352",
   "INV-0353",
   "INV-0354",
   "INV-0355"
  ],
  "performance": {
   "trials_3y": 16,
   "participants_3y": 993,
   "median_startup_days": 102,
   "enrolled_per_month": 4.5,
   "retention_pct": 94
  }
 },
 {
  "id": "SITE-0149",
  "name": "Pacific Crest Rheumatology and Immunology",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "immuno",
   "resp"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0162",
  "staff": [
   {
    "name": "Molly Watanabe, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0159",
    "email": "molly.watanabe@pacific-crest-rheumatology-and-immunology.example.org"
   },
   {
    "name": "Ravi Petrov",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0176",
    "email": "ravi.petrov@pacific-crest-rheumatology-and-immunology.example.org"
   }
  ],
  "investigators": [
   "INV-0356",
   "INV-0357"
  ],
  "performance": {
   "trials_3y": 6,
   "participants_3y": 274,
   "median_startup_days": 73,
   "enrolled_per_month": 3.3,
   "retention_pct": 89
  }
 },
 {
  "id": "SITE-0150",
  "name": "Schuylkill University Hospital",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "onc",
   "cardio",
   "neuro",
   "mh",
   "immuno"
  ],
  "city_key": "philadelphia",
  "city": "Philadelphia",
  "state": "PA",
  "lat": 39.9526,
  "lng": -75.1652,
  "phone": "(215) 555-0147",
  "staff": [
   {
    "name": "Fatima Kim, RN",
    "role": "Research nurse coordinator",
    "phone": "(215) 555-0125",
    "email": "fatima.kim@schuylkill-university-hospital.example.org"
   },
   {
    "name": "Yuki Kowalczyk",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0118",
    "email": "yuki.kowalczyk@schuylkill-university-hospital.example.org"
   },
   {
    "name": "Grace Rossi",
    "role": "Clinical research coordinator",
    "phone": "(215) 555-0198",
    "email": "grace.rossi@schuylkill-university-hospital.example.org"
   }
  ],
  "investigators": [
   "INV-0358",
   "INV-0359",
   "INV-0360",
   "INV-0361"
  ],
  "performance": {
   "trials_3y": 16,
   "participants_3y": 684,
   "median_startup_days": 110,
   "enrolled_per_month": 3.2,
   "retention_pct": 87
  }
 },
 {
  "id": "SITE-0151",
  "name": "Prairie University Medical Center",
  "aliases": [],
  "type": "academic",
  "focus": [
   "general",
   "neuro",
   "immuno",
   "resp",
   "id"
  ],
  "city_key": "kansascity",
  "city": "Kansas City",
  "state": "MO",
  "lat": 39.0997,
  "lng": -94.5786,
  "phone": "(816) 555-0102",
  "staff": [
   {
    "name": "Mateo Herrera, RN",
    "role": "Research nurse coordinator",
    "phone": "(816) 555-0140",
    "email": "mateo.herrera@prairie-university-medical-center.example.org"
   },
   {
    "name": "Kwame Hollis",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0186",
    "email": "kwame.hollis@prairie-university-medical-center.example.org"
   },
   {
    "name": "Miguel Brandt",
    "role": "Clinical research coordinator",
    "phone": "(816) 555-0154",
    "email": "miguel.brandt@prairie-university-medical-center.example.org"
   }
  ],
  "investigators": [
   "INV-0362",
   "INV-0363",
   "INV-0364",
   "INV-0365"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 48,
   "median_startup_days": 68,
   "enrolled_per_month": 1.2,
   "retention_pct": 84
  }
 },
 {
  "id": "SITE-0152",
  "name": "Westwood Sleep and Mood Research",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh",
   "neuro"
  ],
  "city_key": "losangeles",
  "city": "Los Angeles",
  "state": "CA",
  "lat": 34.0522,
  "lng": -118.2437,
  "phone": "(310) 555-0149",
  "staff": [
   {
    "name": "Mei Mbeki, RN",
    "role": "Research nurse coordinator",
    "phone": "(310) 555-0158",
    "email": "mei.mbeki@westwood-sleep-and-mood-research.example.org"
   },
   {
    "name": "Darius Lindgren",
    "role": "Clinical research coordinator",
    "phone": "(310) 555-0127",
    "email": "darius.lindgren@westwood-sleep-and-mood-research.example.org"
   }
  ],
  "investigators": [
   "INV-0366",
   "INV-0367"
  ],
  "performance": {
   "trials_3y": 10,
   "participants_3y": 416,
   "median_startup_days": 158,
   "enrolled_per_month": 3.1,
   "retention_pct": 74
  }
 },
 {
  "id": "SITE-0153",
  "name": "Puget Sound Recovery Research Center",
  "aliases": [],
  "type": "clinic",
  "focus": [
   "mh"
  ],
  "city_key": "seattle",
  "city": "Seattle",
  "state": "WA",
  "lat": 47.6062,
  "lng": -122.3321,
  "phone": "(206) 555-0177",
  "staff": [
   {
    "name": "Owen Brooks, RN",
    "role": "Research nurse coordinator",
    "phone": "(206) 555-0130",
    "email": "owen.brooks@puget-sound-recovery-research-center.example.org"
   },
   {
    "name": "Tamara Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(206) 555-0123",
    "email": "tamara.vasquez@puget-sound-recovery-research-center.example.org"
   }
  ],
  "investigators": [
   "INV-0368",
   "INV-0369"
  ],
  "performance": {
   "trials_3y": 4,
   "participants_3y": 80,
   "median_startup_days": 102,
   "enrolled_per_month": 1.5,
   "retention_pct": 82
  }
 },
 {
  "id": "SITE-0154",
  "name": "Harbor East Recovery Clinic",
  "aliases": [],
  "type": "community",
  "focus": [
   "mh"
  ],
  "city_key": "baltimore",
  "city": "Baltimore",
  "state": "MD",
  "lat": 39.2904,
  "lng": -76.6122,
  "phone": "(410) 555-0123",
  "staff": [
   {
    "name": "Darius Lindqvist, RN",
    "role": "Research nurse coordinator",
    "phone": "(410) 555-0101",
    "email": "darius.lindqvist@harbor-east-recovery-clinic.example.org"
   },
   {
    "name": "Ingrid Vasquez",
    "role": "Clinical research coordinator",
    "phone": "(410) 555-0164",
    "email": "ingrid.vasquez@harbor-east-recovery-clinic.example.org"
   }
  ],
  "investigators": [
   "INV-0370",
   "INV-0371"
  ],
  "performance": {
   "trials_3y": 3,
   "participants_3y": 18,
   "median_startup_days": 51,
   "enrolled_per_month": 0.7,
   "retention_pct": 82
  }
 }
];
export const siteById = Object.fromEntries(sites.map((s) => [s.id, s]));
export const siteByName = Object.fromEntries(sites.map((s) => [s.name, s]));
