import s1Image from "@assets/stock_images/messy_vs_clean_indus_9b5070bb.jpg";
import s2Image from "@assets/stock_images/organized_industrial_2ac62c84.jpg";
import s3Image from "@assets/stock_images/industrial_machine_m_f89388d5.jpg";
import s4Image from "@assets/stock_images/industrial_safety_si_d565d4b1.jpg";
import s5Image from "@assets/stock_images/industrial_team_audi_e752e555.jpg";

export type ESGType = "E" | "S" | "G";

export interface StepData {
  id: string;
  title: string;
  name: string;
  description: string;
  activities: string[];
  impacts: {
    type: ESGType;
    text: string;
  }[];
  image: string;
}

export const steps: StepData[] = [
  {
    id: "1S",
    title: "1S",
    name: "SORT",
    description: "Removal of scrap, excess items, obsolete tools, waste",
    activities: ["Sort out necessary & unnecessary items", "Red Tagging Strategy"],
    impacts: [
      { type: "E", text: "Less waste, better recycling" },
      { type: "G", text: "Inventory accuracy" },
    ],
    image: s1Image,
  },
  {
    id: "2S",
    title: "2S",
    name: "SET IN ORDER",
    description: "Marked locations for tools, fire equipment, chemicals, walkways",
    activities: ["A place for everything & everything in its place", "Shadow boards & Floor marking"],
    impacts: [
      { type: "S", text: "Safer workplace" },
      { type: "G", text: "Process discipline" },
    ],
    image: s2Image,
  },
  {
    id: "3S",
    title: "3S",
    name: "SHINE",
    description: "Cleaning of machines, oil leakage control, dust removal",
    activities: ["Cleaning with inspection", "Preventive maintenance"],
    impacts: [
      { type: "E", text: "Pollution prevention" },
      { type: "S", text: "Healthy working conditions" },
    ],
    image: s3Image,
  },
  {
    id: "4S",
    title: "4S",
    name: "STANDARDIZE",
    description: "SOPs, color coding, fire layouts, emergency signage",
    activities: ["Standard Operating Procedures", "Visual Management"],
    impacts: [
      { type: "G", text: "Compliance & audit readiness" },
      { type: "S", text: "Skill & training consistency" },
    ],
    image: s4Image,
  },
  {
    id: "5S",
    title: "5S",
    name: "SUSTAIN",
    description: "Audit, Digital Checklist, rewards, Continuous Monitoring",
    activities: ["Self-discipline", "Continuous Improvement"],
    impacts: [
      { type: "E", text: "Sustainable Environment" },
      { type: "S", text: "Safety Culture" },
      { type: "G", text: "Continuous Improvement Culture" },
    ],
    image: s5Image,
  },
];
