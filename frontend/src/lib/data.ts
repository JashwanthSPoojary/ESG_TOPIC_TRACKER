import type { TopicList } from "../types/form.types";

export const formDataList:TopicList[] = [
  {
    name: "Environmental Impact",
    code: "ENV-001",
    desc: "Covers topics related to environmental sustainability.",
    type: "Environmental",
    frameworkReferences: [
      {
        type: "Carbon Emissions",
        code: "ENV-FR-101",
        desc: "Tracking and reducing carbon footprint."
      },
      {
        type: "Energy Efficiency",
        code: "ENV-FR-102",
        desc: "Use of renewable energy and efficient resource consumption."
      }
    ],
    subtopics: [
      {
        name: "Greenhouse Gas Reduction",
        code: "ENV-ST-001",
        desc: "Strategies for reducing GHG emissions.",
        industries: "Energy"
      },
      {
        name: "Waste Management",
        code: "ENV-ST-002",
        desc: "Recycling, waste reduction, and sustainable disposal methods.",
        industries: "Manufacturing"
      }
    ]
  },
  {
    name: "Corporate Governance",
    code: "GOV-001",
    desc: "Covers leadership, ethics, and compliance structures.",
    type: "Governance",
    frameworkReferences: [
      {
        type: "Board Composition",
        code: "GOV-FR-301",
        desc: "Structure and diversity of board members."
      },
      {
        type: "Transparency",
        code: "GOV-FR-302",
        desc: "Disclosures, audits, and anti-corruption policies."
      }
    ],
    subtopics: [
      {
        name: "Executive Compensation",
        code: "GOV-ST-001",
        desc: "Aligning pay with performance and values.",
        industries: "Finance"
      },
      {
        name: "Risk Management",
        code: "GOV-ST-002",
        desc: "Compliance and enterprise risk strategies.",
        industries: "Banking"
      }
    ]
  }
]
