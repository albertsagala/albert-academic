export const person = {
  name: "Research Hub",
  title: "Engineering and Applied Research",
  url: "https://albert.tobasmartfarming.com",
  researchPlatformName: "Toba Smart Farming",
  researchPlatformUrl: "https://www.tobasmartfarming.com",
  description:
    "Research notes on intelligent control, precision agriculture, IoT, and automation.",
} as const;

export const researchAreas = [
  {
    title: "Intelligent Control and Cyber-Physical Systems",
    body: "Control of physical processes that are observed, decided, and actuated through computation, with the loop treated as an engineering system rather than a single algorithm.",
  },
  {
    title: "Artificial Intelligence for Precision Agriculture",
    body: "Learning methods applied to cultivation decisions inside instrumented growing environments, including sequential climate policy studied under agronomic constraints.",
  },
  {
    title: "Internet of Things and Wireless Sensor Networks",
    body: "Distributed sensing and low-power wireless networks for environmental and operational measurements that must remain tied to where they were taken.",
  },
  {
    title: "Instrumentation, Automation, and Edge Computing",
    body: "Sensors, actuators, and on-site computation used to measure a process and close the loop without treating the cloud as the only place a decision can be made.",
  },
] as const;


export const nav = [
  { href: "/notes/", label: "Research Notes" },
  { href: "#biography", label: "Overview" },
  { href: "#research", label: "Research" },
  { href: "#platform", label: "Research platform" },
] as const;
