// 2025-2026 Relationship Map Data — Andrew & Paige
// Owns window.MAP_REGIONS, window.MAP_LOCATIONS, and window.MAP_ROUTE_IDS.

(function () {
  window.MAP_REGIONS = {
    all: {
      key: "all",
      label: "All 2026",
      subtitle: "Home base at Precita Park to New York, 33 stops across our year",
      center: [37.8, -96.5],
      zoom: 4,
      bounds: [
        [27.8, -124.2],
        [43.4, -71.8]
      ],
      color: "#C84B31"
    },
    bay: {
      key: "bay",
      label: "Bay Area & Pacifica",
      subtitle: "San Francisco, Pacifica, Oakland, Marin, Calistoga & Stanford",
      center: [37.85, -122.38],
      zoom: 9,
      bounds: [
        [37.38, -122.72],
        [38.68, -122.05]
      ],
      color: "#B8860B"
    },
    coast: {
      key: "coast",
      label: "California Coast",
      subtitle: "Highway 1 south from San Simeon to Los Angeles",
      center: [35.0, -119.9],
      zoom: 7,
      bounds: [
        [33.85, -121.6],
        [36.05, -117.9]
      ],
      color: "#C84B31"
    },
    texas: {
      key: "texas",
      label: "Texas",
      subtitle: "Houston, Buc-ee's, Waco & Austin",
      center: [30.55, -96.55],
      zoom: 7,
      bounds: [
        [29.35, -98.2],
        [31.95, -94.95]
      ],
      color: "#2B4570"
    },
    east: {
      key: "east",
      label: "Chicago & NYC",
      subtitle: "Lake Michigan & Manhattan to Brooklyn",
      center: [41.2, -80.8],
      zoom: 6,
      bounds: [
        [40.1, -88.5],
        [42.5, -73.2]
      ],
      color: "#234236"
    }
  };

  window.MAP_LOCATIONS = [
    // --- Home Base (Precita Park & Charlie's Cafe) ---
    {
      id: "precita-park",
      name: "Precita Park & Charlie's Cafe",
      region: "bay",
      lat: 37.7476,
      lng: -122.415,
      date: "All of 2026",
      category: "Home Base",
      isHomeBase: true,
      note: "Morning coffees at Charlie's Cafe, easy walks through Precita Park, and the warm Bernal Heights home base every 2026 adventure launched from and came back to.",
      photo: "assets/featured/andrew-couch.jpg"
    },

    // --- Bay Area & Pacifica (gold #B8860B) ---
    {
      id: "mission-rock",
      name: "Mission Rock & La Mar",
      region: "bay",
      lat: 37.7728,
      lng: -122.3878,
      date: "Dec 2025",
      category: "How It Started",
      note: "Two Quora and Google Cloud meals by the water: dinner at Mission Rock Seafood and lunch at La Mar. The best work-adjacent calendar invites of our lives.",
      photo: "assets/supplemental/mission-rock.jpg"
    },
    {
      id: "pacifica-kite",
      name: "Pacifica Beach Kite Flying",
      region: "bay",
      lat: 37.6138,
      lng: -122.4869,
      date: "Aug 1, 2026",
      category: "Bay Area & Pacifica",
      note: "Flying a kite right on the beach in Pacifica, catching the steady Pacific breeze with salt air and surf all around.",
      photo: "assets/featured/pacifica-kite.jpg"
    },
    {
      id: "stern-grove",
      name: "Stern Grove Amphitheater",
      region: "bay",
      lat: 37.7362,
      lng: -122.4761,
      date: "Jun 28, 2026",
      category: "Live Music",
      note: "Picnic blankets under the eucalyptus canopy for a stacked summer run: TuneYards, Violent Femmes, and Japanese Breakfast filling the canyon.",
      photo: "assets/featured/stern-grove-tickets.jpg"
    },
    {
      id: "chase-center",
      name: "Chase Center (Warriors & Valkyries)",
      region: "bay",
      lat: 37.768,
      lng: -122.3877,
      date: "Oct 4 - 17, 2026",
      category: "Bay Area Sports",
      note: "Cheering at Warriors and Golden State Valkyries games by the bay, loud crowds and courtside energy all season.",
      photo: "assets/featured/valkyries-mural.jpg"
    },
    {
      id: "prelinger-arboretum",
      name: "Prelinger Library & SF Arboretum",
      region: "bay",
      lat: 37.7795,
      lng: -122.4114,
      date: "2026",
      category: "San Francisco",
      note: "Two of the city's best reading sanctuaries: floor-to-ceiling ephemera at Prelinger Library and botanical books tucked inside the Arboretum.",
      photo: "assets/supplemental/prelinger-library.jpg"
    },
    {
      id: "glen-canyon",
      name: "Glen Canyon & Bird & Beckett",
      region: "bay",
      lat: 37.7351,
      lng: -122.4418,
      date: "2026",
      category: "San Francisco",
      note: "Hiking straight across San Francisco on the Cross-Town Trail through Glen Canyon, then browsing jazz records and paperbacks at Bird & Beckett.",
      photo: "assets/supplemental/bird-and-beckett.jpg"
    },
    {
      id: "byobw-vermont",
      name: "Vermont Street (BYOBW)",
      region: "bay",
      lat: 37.7586,
      lng: -122.4041,
      date: "Apr 5, 2026",
      category: "San Francisco",
      note: "Plastic tricycles and inflatable dinosaurs hurtling down San Francisco's crookedest street at Bring Your Own Big Wheel.",
      photo: "assets/featured/byobw-dinos.jpg"
    },
    {
      id: "four-star-theatre",
      name: "4 Star Theatre",
      region: "bay",
      lat: 37.783,
      lng: -122.4828,
      date: "Dec 3, 2026",
      category: "Film",
      note: "Big-screen movie nights in the Richmond District, from A Charlie Brown Christmas to sci-fi classics and your very first Rocky Horror.",
      photo: "assets/supplemental/four-star-theatre.jpg"
    },
    {
      id: "amoeba-music",
      name: "Amoeba Music (SF & Berkeley)",
      region: "bay",
      lat: 37.7698,
      lng: -122.453,
      date: "2026",
      category: "Music & Vinyl",
      note: "Crate-digging through rows of records at Amoeba Music on Haight Street and across the bay in Berkeley.",
      photo: "assets/supplemental/amoeba-music.jpg"
    },
    {
      id: "tiat-sf",
      name: "TIAT SF Exhibition",
      region: "bay",
      lat: 37.7817,
      lng: -122.4087,
      date: "2026",
      category: "Art & Tech",
      note: "Having my piece exhibited at TIAT (The Intersection of Art and Technology), with you helping source and haul the exact chair it needed.",
      photo: null
    },
    {
      id: "sweeties-art-bar",
      name: "Sweetie's Art Bar",
      region: "bay",
      lat: 37.8049,
      lng: -122.4126,
      date: "Sep 2026",
      category: "San Francisco",
      note: "North Beach drinks surrounded by floor-to-ceiling local paintings, quirky curiosities, and neighborhood warmth at Sweetie's Art Bar.",
      photo: "assets/supplemental/sweeties-art-bar.jpg"
    },
    {
      id: "asian-art-voyager",
      name: "Asian Art Museum (Voyager Exhibit)",
      region: "bay",
      lat: 37.7802,
      lng: -122.4162,
      date: "Nov 2026",
      category: "San Francisco",
      note: "Spending an afternoon at the Asian Art Museum exploring the Voyager Golden Record exhibit and humanity's message into interstellar space.",
      photo: "assets/supplemental/asian-art-voyager.jpg"
    },
    {
      id: "oakland-mosswood",
      name: "Oakland (Mosswood & Cliff Stoll Wishlist)",
      region: "bay",
      lat: 37.8235,
      lng: -122.2602,
      date: "2026",
      category: "East Bay",
      note: "Seeing Pavement at Mosswood Meltdown and crate-digging across the bay, plus our next stop on the list: visiting Cliff Stoll's Klein bottle workshop.",
      photo: "assets/supplemental/klein-bottle.jpg"
    },
    {
      id: "marin-civic-redwoods",
      name: "Marin Civic Center & California Redwoods",
      region: "bay",
      lat: 38.0005,
      lng: -122.5313,
      date: "Jul 4, 2026",
      category: "North Bay",
      note: "Walking Frank Lloyd Wright's sweeping blue-roofed arches in Marin and hiking beneath towering California redwoods.",
      photo: "assets/featured/redwoods.jpg"
    },
    {
      id: "old-faithful-ca",
      name: "Old Faithful Geyser of California",
      region: "bay",
      lat: 38.5917,
      lng: -122.5964,
      date: "Jul 2026",
      category: "Northern California",
      note: "Watching the geothermal geyser shoot steam high into the Calistoga sky on our summer drive north through Napa Valley.",
      photo: "assets/supplemental/old-faithful-ca.jpg"
    },
    {
      id: "petrified-forest-ca",
      name: "The Petrified Forest",
      region: "bay",
      lat: 38.5542,
      lng: -122.6364,
      date: "Jul 2026",
      category: "Northern California",
      note: "Walking the shaded Calistoga trail past three-million-year-old giant redwood trunks turned completely to stone.",
      photo: "assets/supplemental/petrified-forest-ca.jpg"
    },
    {
      id: "stanford",
      name: "Stanford University",
      region: "bay",
      lat: 37.4275,
      lng: -122.1697,
      date: "Dec 2026",
      category: "Math & Robotics",
      note: "AI for Math workshop alongside Terry Tao and Fields Medalists, Donald Knuth's Christmas lecture, and cheering tiny quadrupeds at CS 123 Pupper demo day.",
      photo: null
    },
    {
      id: "computer-history-museum",
      name: "Computer History Museum",
      region: "bay",
      lat: 37.4143,
      lng: -122.0774,
      date: "May 2026",
      category: "Math & Computing",
      note: "Tracing decades of computing milestones in Mountain View alongside Wikipedia's birthday celebration and Wikimedia edits.",
      photo: "assets/supplemental/computer-history-museum.jpg"
    },

    // --- California Coast (vermilion #C84B31) ---
    {
      id: "hearst-castle",
      name: "Hearst Castle & Elephant Seals",
      region: "coast",
      lat: 35.6852,
      lng: -121.1682,
      date: "Nov 26 - 29, 2026",
      category: "Highway 1",
      note: "Gilded pools high on the hilltop and noisy elephant seals sprawled across the beach below along Highway 1.",
      photo: null
    },
    {
      id: "morro-rock",
      name: "Morro Rock",
      region: "coast",
      lat: 35.3694,
      lng: -120.8676,
      date: "Nov 26 - 29, 2026",
      category: "Highway 1",
      note: "Watching Morro Rock rise straight out of the Pacific surf on our road trip down the Central Coast.",
      photo: null
    },
    {
      id: "slo-madonna",
      name: "SLO Architecture Graveyard & Madonna Inn",
      region: "coast",
      lat: 35.3082,
      lng: -120.654,
      date: "Nov 26 - 29, 2026",
      category: "Central Coast",
      note: "Wandering experimental concrete structures in Poly Canyon's Architecture Graveyard, then stepping into the pink-and-gold wonderland of Madonna Inn.",
      photo: "assets/supplemental/madonna-inn.jpg"
    },
    {
      id: "griffith-observatory",
      name: "Griffith Observatory",
      region: "coast",
      lat: 34.1184,
      lng: -118.3004,
      date: "2026",
      category: "Los Angeles",
      note: "Leaning back under the planetarium dome in Los Angeles and peering through the telescopes above the city lights.",
      photo: "assets/featured/telescope.jpg"
    },

    // --- Texas (indigo #2B4570) ---
    {
      id: "houston-rothko",
      name: "Rothko Chapel, Menil & Vegan Kolaches",
      region: "texas",
      lat: 29.7376,
      lng: -95.3961,
      date: "Dec 19 - 20, 2026",
      category: "Houston, TX",
      note: "Standing quietly inside the Rothko Chapel, exploring the Menil Collection and MFAH for your first time, and tracking down warm vegan kolaches.",
      photo: "assets/featured/kolache-rothko.jpg"
    },
    {
      id: "houston-rice-pavement",
      name: "Rice Turrell Skyspace & Pavement Houston",
      region: "texas",
      lat: 29.7174,
      lng: -95.4018,
      date: "Dec 19 - 20, 2026",
      category: "Houston, TX",
      note: "Watching the Texas twilight shift inside James Turrell's framed aperture at Rice University and browsing Pavement in Houston.",
      photo: "assets/featured/pavement-tx.jpg"
    },
    {
      id: "bucees-tx",
      name: "Buc-ee's Texas",
      region: "texas",
      lat: 29.963,
      lng: -96.8855,
      date: "Dec 19 - 20, 2026",
      category: "Texas Road Trip",
      note: "An essential Texas highway pilgrimage: endless aisles of snacks, beaver merch, and road-trip fuel between Houston and Central Texas.",
      photo: "assets/featured/bucees.jpg"
    },
    {
      id: "waco-mammoth",
      name: "Waco Mammoth Dig",
      region: "texas",
      lat: 31.6064,
      lng: -97.1743,
      date: "Dec 19 - 20, 2026",
      category: "Waco, TX",
      note: "Looking straight down into an Ice Age nursery herd preserved at Waco Mammoth National Monument.",
      photo: "assets/supplemental/waco-mammoth.jpg"
    },
    {
      id: "ut-austin-skyspace",
      name: "UT Austin Turrell Skyspace",
      region: "texas",
      lat: 30.2895,
      lng: -97.7355,
      date: "Dec 19 - 20, 2026",
      category: "Austin, TX",
      note: "Completing our Texas Turrell double-header under the open twilight sky of The Color Inside at UT Austin.",
      photo: null
    },
    {
      id: "umlauf-austin",
      name: "Umlauf Sculpture Garden",
      region: "texas",
      lat: 30.264,
      lng: -97.7654,
      date: "Dec 19 - 20, 2026",
      category: "Austin",
      note: "Wandering shaded garden paths lined with expressive bronze and stone sculptures beside Zilker Park in Austin.",
      photo: "assets/supplemental/umlauf-sculpture-garden.jpg"
    },

    // --- Chicago & NYC (forest #234236) ---
    {
      id: "chicago",
      name: "Carmen & Danny's Wedding in Chicago",
      region: "east",
      lat: 41.8827,
      lng: -87.6233,
      date: "Aug 7 - 10, 2026",
      category: "Chicago, IL",
      note: "Celebrating Carmen & Danny's wedding together in Chicago, taking distorted skyline selfies under Cloud Gate (The Bean), and gallery hopping at the Art Institute of Chicago.",
      photo: "assets/featured/wedding-couch.jpg"
    },
    {
      id: "nyc-momath",
      name: "MoMath & M.C. Escher Exhibit",
      region: "east",
      lat: 40.744,
      lng: -73.9873,
      date: "Oct 25 - 31, 2026",
      category: "New York City",
      note: "Impossible staircases, square-wheeled tricycles, and tessellations at the National Museum of Mathematics.",
      photo: null
    },
    {
      id: "nyc-met-opera",
      name: "Met Opera (Lincoln in the Bardo)",
      region: "east",
      lat: 40.7727,
      lng: -73.9841,
      date: "Oct 25 - 31, 2026",
      category: "New York City",
      note: "Dressing up for Lincoln Center to see Lincoln in the Bardo come alive on the Metropolitan Opera stage.",
      photo: null
    },
    {
      id: "nyc-moma-brooklyn",
      name: "MoMA & Brooklyn Poetry Slam",
      region: "east",
      lat: 40.7614,
      lng: -73.9776,
      date: "Oct 25 - 31, 2026",
      category: "Manhattan & Brooklyn",
      note: "Modern masters at MoMA, contemporary art in Brooklyn, and an electric Brooklyn poetry slam that brought the whole room to its feet.",
      photo: null
    }
  ];

  // Ordered stops for the dashed editorial flight & road-trip arcs:
  // Precita Park -> SF Waterfront -> Pacifica -> SLO -> LA -> Houston -> Waco -> Austin -> Chicago -> NYC
  window.MAP_ROUTE_IDS = [
    "precita-park",
    "mission-rock",
    "pacifica-kite",
    "slo-madonna",
    "griffith-observatory",
    "houston-rothko",
    "waco-mammoth",
    "ut-austin-skyspace",
    "chicago",
    "nyc-momath"
  ];
})();
