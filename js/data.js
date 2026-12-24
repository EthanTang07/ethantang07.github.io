/* =========================================================
   Gallery content. Edit this file to change the cards.

   title   name under the card
   tags    projects: [category, date made], e.g. ["Personal", "Dec 2026"]
           (category: Personal, Class, Club, Competition...)
           experience: [dates]
   kicker  small line above the blurb (shows on hover)
   blurb   intro text revealed when the photo fades on hover
           (drafts pulled from your resume; rewrite in your own words)
   href    detail page. Leave it out and the card isn't clickable
           (its hover text says "Write-up coming soon")
   cover   photo path. Until the file exists a placeholder shows.
   credit  optional photo credit, shown on the card
   accent  blue | green | purple
   ========================================================= */

window.EXPERIENCE = [
  {
    title: "Engineering Solutions at Berkeley",
    tags: ["Sep 2026 – Now"],
    kicker: "Head of Business and Operations",
    blurb: "I check in with our 5 project teams each week and get them the materials and fabrication they need. I've also reached out to 500+ companies and made a portfolio that helped bring in 3 new clients.",
    href: "work/esb.html",
    cover: "assets/work/esb/cover.jpg",
    accent: "blue"
  },
  {
    title: "Cal VSA Lion Dance",
    tags: ["2026 – Now"],
    kicker: "Head Coordinator Intern",
    blurb: "Keeping a ~75-member team's lions in shape: replaced internal supports and handles without damaging the papier-mâché shells, and rebuilt attendance check-in with Google Sheets, Apps Script and QR codes.",
    cover: "assets/work/lion-dance/cover.jpg",
    accent: "green"
  },
  {
    title: "Caltech",
    tags: ["Summer 2025"],
    kicker: "Research Intern",
    blurb: "Turned galaxy-cluster merger simulations into 3D movies with Python and yt. When yt couldn't render two fields at once, we found another way to show the shock waves.",
    href: "work/caltech.html",
    cover: "assets/work/caltech/cover.jpg",
    accent: "purple"
  },
  {
    title: "Project KoreX",
    tags: ["2021 – 2026"],
    kicker: "Founder & Program Lead",
    blurb: "Built an eight-week summer curriculum teaching ~100 K–8 students a year coding, Python and CAD, and coached a team that won Zero Robotics in 2021. We competed again in 2022, when the finals ran aboard the ISS.",
    cover: "assets/work/korex/cover.jpg",
    credit: "Photo: NASA",
    accent: "blue"
  }
];

window.PROJECTS = [
  {
    title: "Poker Chip Rake",
    tags: ["Personal", "Dec 2026"],
    kicker: "Personal · Snap-fit · 3D printed",
    blurb: "A two-piece chip rake that snaps together with no screws or glue. Three CAD drafts in Onshape, printed in PLA in about 2.5 hours for ~$0.24 of filament, and it fits in our poker case.",
    href: "projects/poker-rake.html",
    cover: "assets/projects/poker-rake/cover.jpg",
    accent: "blue"
  },
  {
    title: "Snowblower Concept",
    tags: ["Competition", "Nov 2026"],
    kicker: "Autodesk CADathon · Nov 2026",
    blurb: "A robot that clears snow off a driveway by itself. We dropped our first idea, melting the snow, because it took too much energy. I modeled the chassis and worked on the impeller.",
    href: "projects/snowblower.html",
    cover: "assets/projects/snowblower/cover.jpg",
    accent: "green"
  },
  {
    title: "Automatic Card Shuffler",
    tags: ["Personal", "In progress"],
    kicker: "Personal · In progress",
    blurb: "A companion to the chip rake: an automatic card shuffler, CAD-only so far. [Placeholder: what it does and how the mechanism works.]",
    cover: "assets/projects/card-shuffler/cover.jpg",
    accent: "blue"
  },
  {
    title: "Custom Easel Chalkboards",
    tags: ["Eagle Scout", "Aug 2025"],
    kicker: "Eagle Scout project · Aug 2025",
    blurb: "Designed five fold-out chalkboards to replace flyers that kept falling off my high school's walls, raised about $700, and led 21 volunteers through 156 hours of building.",
    href: "projects/easel-chalkboards.html",
    cover: "assets/projects/easel-chalkboards/cover.jpg",
    accent: "green"
  }
];
