export type Testimonial = {
  name: string;
  role?: string;
  quote: string;
};

export type Ministry = {
  id: string;
  name: string;
  description: string;
  icon: string;
  meetingTimes?: string;
  contactEmail?: string;
};

export type ChurchEvent = {
  id: string;
  title: string;
  date: string;
  time?: string;
  location?: string;
  description: string;
};

export type Sermon = {
  id: string;
  title: string;
  date: string;
  speaker: string;
  videoUrl?: string;
  audioUrl?: string;
  description?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    role: "Member since 2015",
    quote:
      "Mineral Wells Church truly feels like family. From the moment I walked in, I knew I had found my home.",
  },
  {
    name: "James & Linda T.",
    role: "Members since 2019",
    quote:
      "The warmth here is real. Our kids love their programs, and we've grown more in faith than we ever expected.",
  },
  {
    name: "Marcus R.",
    role: "Member since 2021",
    quote:
      "I was new to the area and nervous to visit. Within one Sunday I was welcomed like I'd been there for years.",
  },
  {
    name: "Patricia K.",
    role: "Member since 2012",
    quote:
      "The small groups changed my life. I found genuine community and accountability that I didn't know I was missing.",
  },
  {
    name: "David N.",
    role: "Member since 2023",
    quote:
      "The worship here is powerful and the message is always grounded in Scripture. I leave every Sunday encouraged.",
  },
];

export const ministries: Ministry[] = [
  {
    id: "kids",
    name: "Kids Ministry",
    description:
      "A fun, safe, and faith-filled environment where children ages birth through 5th grade discover who Jesus is and how much He loves them.",
    icon: "🌟",
    meetingTimes: "Sundays during worship service",
    contactEmail: "kids@mineralwellschurch.org",
  },
  {
    id: "youth",
    name: "Youth & Students",
    description:
      "Middle and high school students gather weekly to grow in faith, build real friendships, and navigate life together with purpose.",
    icon: "⚡",
    meetingTimes: "Wednesdays 6:30 PM",
    contactEmail: "youth@mineralwellschurch.org",
  },
  {
    id: "smallgroups",
    name: "Adult Small Groups",
    description:
      "Life is better in community. Our small groups meet throughout the week for Bible study, prayer, and genuine connection.",
    icon: "🤝",
    meetingTimes: "Various times throughout the week",
    contactEmail: "groups@mineralwellschurch.org",
  },
  {
    id: "worship",
    name: "Worship & Music",
    description:
      "Our worship team leads the congregation in spirit-filled praise each Sunday. We're always looking for musicians and vocalists to join.",
    icon: "🎵",
    meetingTimes: "Rehearsals Thursday 7 PM",
    contactEmail: "worship@mineralwellschurch.org",
  },
  {
    id: "missions",
    name: "Missions & Outreach",
    description:
      "We're called to serve beyond our walls. Join us in local outreach events and mission trips that make a real difference.",
    icon: "🌍",
    meetingTimes: "Monthly planning meetings",
    contactEmail: "missions@mineralwellschurch.org",
  },
  {
    id: "prayer",
    name: "Prayer Ministry",
    description:
      "Prayer is the foundation of everything we do. Our prayer team intercedes for the church, community, and world.",
    icon: "🙏",
    meetingTimes: "Sundays before service & Tuesdays 6 AM",
    contactEmail: "prayer@mineralwellschurch.org",
  },
];

export const events: ChurchEvent[] = [
  {
    id: "1",
    title: "Sunday Worship Service",
    date: "2026-05-04",
    time: "10:00 AM",
    location: "Main Sanctuary",
    description:
      "Join us for a powerful time of worship, community, and an encouraging message from God's Word.",
  },
  {
    id: "2",
    title: "Community Cookout",
    date: "2026-05-10",
    time: "4:00 PM",
    location: "Church Grounds",
    description:
      "Bring the family for food, fun, and fellowship with our church community. All are welcome!",
  },
  {
    id: "3",
    title: "Youth Night",
    date: "2026-05-14",
    time: "6:30 PM",
    location: "Youth Room",
    description:
      "An evening of games, worship, and a powerful message for middle and high school students.",
  },
  {
    id: "4",
    title: "Small Group Leader Training",
    date: "2026-05-17",
    time: "9:00 AM",
    location: "Fellowship Hall",
    description:
      "Equipping our small group leaders to lead with wisdom, love, and effectiveness.",
  },
];

export const sermons: Sermon[] = [
  {
    id: "1",
    title: "Walking in Faith",
    date: "2026-04-27",
    speaker: "Pastor John Smith",
    description:
      "A message on trusting God even when the path is unclear, drawn from Hebrews 11.",
    videoUrl: "https://www.facebook.com/mineralwellsumc",
  },
  {
    id: "2",
    title: "The Power of Community",
    date: "2026-04-20",
    speaker: "Pastor John Smith",
    description:
      "Why God designed us to live and grow together — a look at Acts 2:42-47.",
    videoUrl: "https://www.facebook.com/mineralwellsumc",
  },
  {
    id: "3",
    title: "Grace Greater Than Our Sin",
    date: "2026-04-13",
    speaker: "Pastor John Smith",
    description:
      "The depth and breadth of God's grace explored through Romans 5:20-21.",
    videoUrl: "https://www.facebook.com/mineralwellsumc",
  },
];
