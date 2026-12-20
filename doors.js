// Everything on the calendar lives here. Edit this file to change a door.
// opens:  the date the door unlocks (YYYY-MM-DD, on the viewer's own clock)
// who:    "Maria", "Kyle" or "Together"
// Keep each task id the same once Maria has started, or its tick is lost.
// This repo is public: no check numbers, phone numbers or ID details in here.
// How the two cartoons look. hairStyle is "ponytail" or "short".
window.PLAYERS = {
  Maria: { hairStyle: "ponytail", hair: "#4a2c20", skin: "#e3ab87", eyes: "#5a3a22", cap: "#f4f3ee", top: "#c4473a", bottom: "#f4f3ee", racquet: "#e9e6da" },
  Kyle: { hairStyle: "short", hair: "#5b4030", skin: "#e8b594", eyes: "#4a6f86", cap: "#22324a", top: "#f4f3ee", bottom: "#22324a", racquet: "#c4473a" }
};

// Big news. A link ending in ?news=luke opens the door, ticks off the task and sets off fireworks.
window.NEWS = {
  luke: {
    task: "luke",
    title: "Luke said yes!",
    lines: [
      "He's agreed to be your mentor, and you'll shadow him in the new year.",
      "It's confirmed: he's a Level 2 coach, so he can supervise your Level 1 hours.",
      "And he's the best coach at Heffron Tennis. How cool is that?"
    ],
    button: "Show me in door 1"
  }
};

window.DOORS = [
  {
    opens: "2026-12-20",
    name: "Before New Year",
    intro: "Five things to finish by 31 December. After that, you're ready to apply for your first coaching course.",
    tasks: [
      {
        id: "course", who: "Maria", title: "Do the free online course", tag: "Free",
        text: "The Participation Coaching Course is self-paced and made for people new to coaching. It shows you how to run Hot Shots sessions for the youngest players.",
        steps: ["Open the course page and follow the link to Bounce, Tennis Australia's learning site.", "Create a Bounce account, or log in if you have one.", "Work through the course at your own pace."],
        links: [["Open the course page", "https://www.tennis.com.au/coaches/coach-education/participation-coaching"]]
      },
      {
        id: "wwcc", who: "Maria", title: "Apply for your Working With Children Check", tag: "Kyle's paying: $112",
        text: "Try to do this before Christmas. It needs a trip to Service NSW, and the centres close over the break.",
        steps: ["Fill in the online form and choose the paid worker check. You'll get an APP number by email.", "Take your APP number and four original ID documents to a Service NSW centre within 28 days. The fee is paid there.", "Go by Thursday 24 December if you can. Centres are closed 25, 26, 28 and 29 December and 1 January.", "Keep the receipt. The course accepts it while you wait for the result."],
        links: [["Start the application", "https://wwccheck.ocg.nsw.gov.au/Apply"], ["Check which ID to bring", "https://ocg.nsw.gov.au/working-children-check/apply-wwcc/proof-identity"], ["Find a Service NSW centre", "https://www.service.nsw.gov.au/service-centre"]]
      },
      {
        id: "police", who: "Maria", title: "Get your National Police Check", tag: "Kyle's paying: $58.90",
        text: "This is separate from the children's check, and the course asks for both.",
        steps: ["Apply online through National Crime Check, the provider Tennis Australia suggests.", "Save the receipt and the certificate."],
        links: [["Open National Crime Check", "https://www.nationalcrimecheck.com.au/"]]
      },
      {
        id: "luke", who: "Kyle", title: "Get Luke on board", tag: "Kyle's job",
        doneText: "Luke said yes. The best coach at Heffron Tennis is your mentor, and you'll shadow him in the new year. He's confirmed as Level 2, so he can supervise your Level 1 hours.",
        text: "Level 1 needs a supervising coach who is at least Level 2, and five hours of coaching a week.",
        steps: ["Ask Luke whether he's a Level 2 (Club Professional) coach.", "Ask whether he'd supervise Maria.", "Ask whether she can help at his sessions, and from when."],
        links: []
      },
      {
        id: "scholarship", who: "Together", title: "Apply for the scholarship", tag: "Maria and Kyle",
        text: "The President's Women in Tennis Scholarship helps pay for coaching courses. It's for women who are already coaching, so helping at Luke's sessions could matter here.",
        steps: ["Email Tennis NSW coach education to ask how to apply, and whether assisting Luke counts as coaching.", "Write the application together.", "Send it in."],
        links: [["Read about the scholarship", "https://www.tennis.com.au/play/women-girls/programs-for-women-coaches/presidents-women-in-tennis-scholarships"], ["Email coach education", "mailto:coachednsw@tennis.com.au?subject=President%27s%20Women%20in%20Tennis%20Scholarship&body=Hi%20Chris%2C%0A%0AI%27m%20planning%20to%20do%20the%20Trainee%20Coaching%20Course%20in%202027%20and%20would%20like%20to%20apply%20for%20the%20President%27s%20Women%20in%20Tennis%20Scholarship.%0A%0ACould%20you%20tell%20me%20how%20to%20apply%2C%20and%20whether%20assisting%20a%20qualified%20coach%20counts%20as%20actively%20coaching%3F%0A%0AThanks%2C%0AMaria"]]
      }
    ]
  },
  {
    opens: "2027-01-04",
    name: "Book your course",
    intro: "Pick a weekend for the Trainee Coaching Course and get your application in.",
    tasks: [
      {
        id: "apply-trainee", who: "Maria", title: "Apply for the Trainee course", tag: "$295",
        text: "Two six-hour days on court. Payment is only asked for once you're accepted.",
        steps: ["Shoalhaven is 6 and 7 March. Apply by 15 February.", "Penrith is 13 and 14 March. Apply by 22 February.", "Sydney Olympic Park also has one in March. Check the calendar for its dates.", "Upload your two checks, or the receipts if you're still waiting."],
        links: [["See the course calendar", "https://www.tennis.com.au/coaches/coach-education/course-and-workshop-calendar"], ["Apply", "https://courseapplications.tennis.com.au/"]]
      }
    ]
  },
  {
    opens: "2027-02-01",
    name: "On court with Luke",
    intro: "Get comfortable running a session before the course weekend.",
    tasks: [
      { id: "assist", who: "Maria", title: "Shadow Luke at your first session", tag: "", text: "You'll shadow him and do a bit of coaching as you go.", steps: ["Agree a regular time with Luke.", "Keep a note of the hours you coach. Level 1 asks for five a week."], links: [] }
    ]
  },
  {
    opens: "2027-03-01",
    name: "Course weekend",
    intro: "Two days on court, and you come out a Trainee coach.",
    tasks: [
      { id: "modules", who: "Maria", title: "Finish the online modules first", tag: "", text: "A one-hour induction and a 45-minute safeguarding course, both on Bounce.", steps: [], links: [["Open Bounce", "https://bounce.tennis.com.au/"]] },
      { id: "weekend", who: "Maria", title: "Do the Trainee course", tag: "", text: "You need to be there for all of both days to pass.", steps: [], links: [] }
    ]
  },
  {
    opens: "2027-04-01",
    name: "Build your hours",
    intro: "Level 1 asks for at least five hours of coaching a week before you start.",
    tasks: [
      { id: "hours", who: "Maria", title: "Reach five hours a week", tag: "", text: "Count every session you help with under a qualified coach.", steps: [], links: [] },
      { id: "pick-l1", who: "Together", title: "Choose a Level 1 course", tag: "", text: "Sydney Olympic Park has one starting in April 2027. Look for later ones too, so you can go when you're ready.", steps: [], links: [["See the course calendar", "https://www.tennis.com.au/coaches/coach-education/course-and-workshop-calendar"]] }
    ]
  },
  {
    opens: "2027-07-01",
    name: "Level 1",
    intro: "The full Development Coaching Course. Finish this and you're a Qualified Tennis Australia Coach.",
    tasks: [
      { id: "l1", who: "Maria", title: "Complete Level 1", tag: "$1,995 in 2026", text: "Ten days on court, 40 supervised coaching hours and three video assessments, with up to 12 months to finish.", steps: [], links: [["Read about coaching courses", "https://www.tennis.com.au/coaches/coach-education"]] }
    ]
  }
];
