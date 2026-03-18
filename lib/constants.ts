export interface Event {
  title: string;
  image: string;
  location: string;
  slug: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Conf 2025",
    image: "/images/event1.png",
    location: "San Francisco, CA",
    slug: "react-conf-2025",
    date: "2025-03-15",
    time: "9:00 AM - 6:00 PM"
  },
  {
    title: "ETHDenver Hackathon 2025",
    image: "/images/event2.png",
    location: "Denver, CO",
    slug: "ethdenver-hackathon-2025",
    date: "2025-02-28",
    time: "8:00 AM - 8:00 PM"
  },
  {
    title: "PyCon US 2025",
    image: "/images/event3.png",
    location: "Pittsburgh, PA",
    slug: "pycon-us-2025",
    date: "2025-05-10",
    time: "10:00 AM - 5:00 PM"
  },
  {
    title: "DevFest 2025",
    image: "/images/event4.png",
    location: "New York, NY",
    slug: "devfest-2025",
    date: "2025-04-20",
    time: "9:30 AM - 7:00 PM"
  },
  {
    title: "Node.js Interactive 2025",
    image: "/images/event5.png",
    location: "Vancouver, Canada",
    slug: "nodejs-interactive-2025",
    date: "2025-06-05",
    time: "11:00 AM - 6:00 PM"
  },
  {
    title: "AI Hackathon San Francisco 2025",
    image: "/images/event6.png",
    location: "San Francisco, CA",
    slug: "ai-hackathon-sf-2025",
    date: "2025-01-25",
    time: "9:00 AM - 10:00 PM"
  }
];

