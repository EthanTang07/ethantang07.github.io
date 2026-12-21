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
   accent  blue | green | purple
   ========================================================= */

window.EXPERIENCE = [
  {
    title: "Engineering Solutions at Berkeley",
    tags: ["Sep 2026 – Now"],
    kicker: "External Operations · Business & Ops",
    blurb: "Helped bring a piezoelectric liquid dispenser to working droplet ejection (0.5–5 mm droplets at 0.25 mm resolution), documented 20+ projects in an 18-page portfolio, and reached out to partners that became 3 clients.",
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
    blurb: "Turned galaxy-cluster merger simulations into animated 3D visualizations of velocity, density and temperature with Python and yt, and worked around a yt multi-field rendering bug.",
    href: "work/caltech.html",
    cover: "assets/work/caltech/cover.jpg",
    accent: "purple"
  },
  {
    title: "Project KoreX",
    tags: ["2021 – 2026"],
    kicker: "Founder & Program Lead",
    blurb: "Built an eight-week summer curriculum teaching ~100 K–8 students a year coding, Python and CAD, and coached a 2021 Zero Robotics championship team whose code ran aboard the ISS.",
    cover: "assets/work/korex/cover.jpg",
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
    blurb: "Placed 2nd. Modelled the chassis and worked on the impeller in Onshape, with a bill of materials of off-the-shelf parts that kept the machine under a $1,000 budget.",
    cover: "assets/projects/snowblower/cover.jpg",
    accent: "green"
  },
  {
    title: "Piezoelectric Liquid Dispenser",
    tags: ["Club", "Fall 2026"],
    kicker: "Engineering Solutions at Berkeley",
    blurb: "Got the prototype to eject by isolating a faulty piezo, swapping oscilloscopes and tuning the drive frequency. It now makes precise droplets from 0.5 to 5 mm.",
    cover: "assets/projects/piezo-dispenser/cover.jpg",
    accent: "purple"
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
    blurb: "Designed 5 custom easel chalkboards, raised $700, and led 25 volunteers over 150 hours using dimensioned sketches, prototypes and jigs.",
    cover: "assets/projects/easel-chalkboards/cover.jpg",
    accent: "green"
  }
];
