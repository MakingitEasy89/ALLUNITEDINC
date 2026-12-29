/* =====================================================================
   ALL UNITED INC. — SITE CONTENT
   Edit this one file to update the whole site. Anything marked PLACEHOLDER
   is sample text to replace. Links must start with https:// to show up.
   ===================================================================== */
const SITE = {
  org: {
    name: "All United Inc.",
    tagline: "All kids. One team.",
    about: "All United Inc. is a 501(c)(3) community sports organization serving the youth of Evangeline Parish through flag football, 7-on-7 football and AAU basketball.",
    motto: "Give young people a place to play, learn and grow together.",
    mission: "The mission of All United Inc. is to empower, educate, and inspire youth throughout Evangeline Parish by providing opportunities in athletics, education, mentorship, and leadership development. We are committed to creating a safe, positive, and inclusive environment where every child, regardless of their background or financial circumstances, has the opportunity to succeed. Through teamwork, discipline, accountability, and community involvement, we strive to develop confident young individuals who excel both on and off the playing field and become productive leaders in their communities.",
    city: "Ville Platte, Louisiana",
    ein: "",                       // optional, e.g. "00-0000000", shown in footer for donors
    contacts: [
      { name: "Cody Ardoin", role: "Co-founder", phone: "337-356-1895", email: "" },
      { name: "Trumaine Johnson", role: "Co-founder", phone: "337-831-4567", email: "" },
      { name: "Cody Jones", role: "Co-founder", phone: "337-831-8457", email: "" }
    ],
    orgEmail: "",                 // PLACEHOLDER: general org email
    social: { facebook: "", instagram: "", youtube: "", tiktok: "", x: "" }
  },

  links: {
    registerForm: "register.html", // the built-in registration form (page in this site)
    registerEndpoint: "",         // Google Apps Script web app URL that saves registrations (see SETUP_REGISTRATION.md)
    registerToken: "",            // any word; must match TOKEN in the Apps Script
    payment: "",                  // Square / Zeffy / PayPal checkout
    donate: "",
    zorts: "",
    commitmentLetter: "",         // PDF or Google Doc link
    playerListSheet: "",          // PRIVATE: only for staff, never shown on the site
    photoUpload: "",              // Google Form / Drive request link for photographers
    playerPortalAlerts: "",       // GroupMe / Remind / TeamSnap join link for registered families
    hudlOrg: "", maxprepsOrg: "",
    map3d: "https://www.google.com/maps/@30.6874,-92.2713,600a,35y,0h,60t/data=!3m1!1e3",
    earth: "https://earth.google.com/web/search/Ville+Platte,+Louisiana"
  },

  /* SUPPORT PAGE. Manager switch: set enabled to false to hide the whole page and every link to it.
     Each option has its own enabled switch and its own payment link (Square, Zeffy, PayPal...).
     Update raised by hand. Set showProgress false to hide the goal bar. */
  support: {
    enabled: true,
    headline: "Help a kid play this season",
    intro: "Every gift helps cover uniforms, entry fees and travel.",
    goal: 5000, raised: 0, showProgress: true,
    // CASH APP (temporary payment method). Replace cashapp-qr.png with the real QR image and set tag to the real $cashtag.
    cashapp: { enabled: true, tag: "$AllUnitedIncc", qr: "cashapp-qr.png" },
    options: [
      { id: "general", title: "Give any amount", amount: "Any", desc: "Goes where the team needs it most.", link: "", enabled: true, kind: "donation" },
      { id: "full", title: "Sponsor a full season", amount: "$250", desc: "Covers one player's uniforms, bag and sweatsuit. We match it to a player who needs help.", link: "", enabled: true, kind: "donation" },
      { id: "half", title: "Sponsor half a season", amount: "$125", desc: "Covers half of one player's season.", link: "", enabled: true, kind: "donation" },
      { id: "team", title: "Business or team sponsor", amount: "Custom", desc: "Your name on our sponsor wall and at events. Call us to set it up.", link: "", enabled: true, kind: "sponsor" },
      { id: "player", title: "Pay a player's fees", amount: "$250", desc: "For a family member or friend paying a specific player's registration.", link: "", enabled: true, kind: "fees" }
    ],
    sponsors: [],        // e.g. ["Smith Family Dental", "Ville Platte Rotary"]
    receiptNote: "After you pay, you get a receipt. Keep it for your records. Receipts are sent once our payment connection is switched on."
  },

  sports: [
    { id: "flag", name: "Flag football", blurb: "Learn the fundamentals, run, catch and have fun.",
      minAge: 5, maxAge: 12, ages: "PLACEHOLDER: ages 5–12", season: "PLACEHOLDER: fall",
      practice: "PLACEHOLDER: Tuesdays and Thursdays, 5:30 PM", location: "PLACEHOLDER: field name",
      coach: { name: "PLACEHOLDER coach", phone: "" }, fee: "PLACEHOLDER", registerOpen: false,
      schedule: [ { date: "2027-09-11", what: "PLACEHOLDER game 1", where: "TBD" } ] },
    { id: "7v7", name: "7-on-7 football", blurb: "Competitive tournament football for 11U/12U, 13U/14U and high school.",
      minAge: 11, maxAge: 18, ages: "11U/12U, 13U/14U, high school", season: "Spring tournament season",
      practice: "PLACEHOLDER: set after rosters are final", location: "Ville Platte High football stadium (tryouts)",
      coach: { name: "Cody Ardoin", phone: "337-356-1895" }, fee: "$250 per player (uniforms, bag and sweatsuit). Non-refundable. Zorts fee (about $15) is separate.",
      registerOpen: true,
      schedule: [
        { date: "2026-12-12", what: "7v7 tryouts: 11U/12U 11:00, 13U/14U 12:00, high school 1:00", where: "Ville Platte High football stadium" },
        { date: "2027-03-06", what: "PLACEHOLDER tournament 1", where: "TBD" },
        { date: "2027-03-27", what: "PLACEHOLDER tournament 2", where: "TBD" }
      ] },
    { id: "basketball", name: "AAU basketball", blurb: "Team basketball with practice, coaching and competition.",
      minAge: 8, maxAge: 18, ages: "PLACEHOLDER: ages 8–18", season: "PLACEHOLDER: winter and spring",
      practice: "PLACEHOLDER", location: "PLACEHOLDER: gym",
      coach: { name: "PLACEHOLDER coach", phone: "" }, fee: "PLACEHOLDER", registerOpen: false,
      schedule: [ { date: "2027-01-16", what: "PLACEHOLDER tournament", where: "TBD" } ] }
  ],

  updates: [
    { date: "2026-12-06", title: "New website in progress", body: "Schedules, forms, player profiles and photos are being added. Check back often." },
    { date: "2026-12-12", title: "7v7 tryouts", body: "Saturday at Ville Platte High football stadium. Bring cleats and water." }
  ],

  /* Events for the calendar. category: games | practice | tryouts | community | meeting
     placeholder:true shows a "Date TBD" badge. */
  events: [
    { date: "2026-12-12", time: "11:00 AM", title: "7v7 tryouts", where: "Ville Platte High football stadium", category: "tryouts", note: "11U/12U 11 AM, 13U/14U 12 PM, high school 1 PM." },
    { date: "2027-01-10", time: "6:00 PM", title: "PLACEHOLDER parent meeting", where: "TBD", category: "meeting", placeholder: true },
    { date: "2027-02-06", time: "9:00 AM", title: "PLACEHOLDER community service day", where: "TBD", category: "community", placeholder: true, note: "Service outreach with our teams." },
    { date: "2027-01-31", time: "", title: "7v7 registration deadline", where: "Online registration form", category: "meeting", note: "Register after making the team. $250 per player." },
    { date: "2027-02-20", dateEnd: "2027-02-21", time: "Feb 20-21", title: "Dream Chasers Showdown", where: "Opelousas, LA", category: "games", tentative: true },
    { date: "2027-02-27", dateEnd: "2027-02-28", time: "Feb 27-28", title: "RPA Battle in the Boot", where: "Baton Rouge, LA", category: "games", tentative: true },
    { date: "2027-03-06", dateEnd: "2027-03-07", time: "Mar 6-7", title: "NG7 Clash for the Cash", where: "Thibodaux, LA", category: "games", tentative: true },
    { date: "2027-03-20", dateEnd: "2027-03-21", time: "Mar 20-21", title: "Southern Elite", where: "Shreveport, LA", category: "games", tentative: true },
    { date: "2027-04-03", dateEnd: "2027-04-04", time: "Apr 3-4", title: "NG7 State (only if we qualify)", where: "Location to be announced", category: "games", tentative: true, note: "If we qualify for State, we skip the April 10-11 event." },
    { date: "2027-04-17", dateEnd: "2027-04-18", time: "Apr 17-18", title: "FSG/Premier Events NIT (if no State)", where: "Houston, TX or Panama City, FL", category: "games", tentative: true, note: "Location to be confirmed." },
    { date: "2027-04-17", time: "10:00 AM", title: "PLACEHOLDER food drive", where: "TBD", category: "community", placeholder: true },
    { date: "2027-05-15", time: "", title: "PLACEHOLDER season banquet", where: "TBD", category: "meeting", placeholder: true }
  ],

  /* Player spotlight. Use only with a parent's OK. photo: file name inside the site folder. */
  spotlight: [
    { name: "PLACEHOLDER Player", detail: "Position, grade, school", story: "A few sentences about the player's effort, growth or a big moment. Replace this text.", photo: "" }
  ],

  /* Recruiting profiles. HIGH SCHOOL players only.
     Only add a player when the parent/guardian has said yes (consent:true) and the
     organization approved any social links (socialApproved:true). Never add a
     phone number, address or birth date. Recruiters are sent to the coach. */
  profiles: [
    { name: "PLACEHOLDER Player One", classYear: 2028, school: "Ville Platte High School", sport: "7v7 football",
      positions: "WR / CB", height: "", weight: "", gpa: "",
      hudl: "", maxpreps: "", film: "", social: { instagram: "", x: "" },
      note: "Short coach's note. Replace this text.", consent: false, socialApproved: false }
  ],

  /* Gallery. type: photo or video. src: file in the site folder, or an https link to a video. */
  gallery: [
    { type: "photo", src: "images/flag-touchdown-reach.jpg", caption: "Flag football: reaching for the goal line" },
    { type: "photo", src: "images/flag-tackle.jpg", caption: "Flag football: a flag pull in stride" },
    { type: "photo", src: "images/flag-face-off.jpg", caption: "Flag football: face to face in the open field" },
    { type: "photo", src: "images/flag-huddle.jpg", caption: "Flag football: huddle between plays" },
    { type: "photo", src: "images/coach-talk-huddle.jpg", caption: "Coaches talking with the team" },
    { type: "photo", src: "images/coach-and-player.jpg", caption: "A coach working one on one" },
    { type: "photo", src: "images/7v7-team-stadium.jpg", caption: "7v7 team and coaches at the stadium" },
    { type: "photo", src: "flyer.jpg", caption: "7v7 tryouts flyer" }
  ],

  /* Players-only page. Replace with real practice notices. */
  portal: {
    notices: [
      { date: "2026-12-06", title: "PLACEHOLDER practice notice", body: "Practice details will be posted here for registered players and families." }
    ],
    checklist: ["Cleats and water", "Sign the commitment letter", "Pay the $250 fee", "Register with Zorts"]
  },

  policies: [
    { id: "commitment", title: "Letter of commitment",
      body: ["Participation requires full commitment from players and parents or guardians.",
        "Practice attendance is required. Absences must be approved by a coach ahead of time. Three straight unapproved misses removes a player from the roster.",
        "Fees are due by the posted deadlines and are non-refundable. Parents provide transportation to practices, games and tournaments."],
      link: "commitmentLetter" },
    { id: "rules", title: "Player rules of engagement",
      body: ["DRAFT for organization approval.",
        "Be on time, in the right gear, and ready to work.",
        "Respect coaches, officials, teammates and opponents. No trash talk, taunting or fighting.",
        "Listen when a coach is talking. Ask questions after.",
        "Take care of uniforms and equipment. Leave every field and gym cleaner than you found it.",
        "Keep up your grades. Coaches may bench players who fall behind in school."] },
    { id: "conduct", title: "Conduct policy for players, parents and guests",
      body: ["DRAFT for organization approval, and please have a qualified person review it.",
        "Players, parents and guests represent All United Inc. at every event.",
        "Cheer for your team. Do not yell at players, coaches or officials.",
        "Bring concerns to a coach or organizer privately, not during a game.",
        "No alcohol, tobacco, vaping or weapons at events. Follow facility rules.",
        "Photos and video of players may be shared by the organization. Tell a coach if you do not want your child featured.",
        "Violations can lead to removal from an event or the program, without refund."] }
  ]
};
