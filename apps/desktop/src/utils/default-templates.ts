import type { Template } from "@hypr/plugin-db";

export const DEFAULT_TEMPLATES: Template[] = [
  {
    id: "product-user-interview",
    user_id: "system",
    title: "🧪 Product: User Interview",
    description:
      "Capture product research insights from user interviews to inform roadmap and design.",
    sections: [
      {
        title: "Interview Basics",
        description:
          "Participant, role, company/team, interview date, interviewer",
      },
      {
        title: "Context & Goals",
        description:
          "Background, triggers, goals for using or considering the product",
      },
      {
        title: "Current Workflow",
        description: "How the task is done today; tools, steps, frequency",
      },
      {
        title: "Pain Points & Constraints",
        description:
          "Top frustrations, constraints, compliance/regulatory considerations",
      },
      {
        title: "Jobs To Be Done",
        description: "JTBD statements capturing desired outcomes",
      },
      {
        title: "Success Metrics",
        description: "How they measure success; time saved, quality, cost",
      },
      {
        title: "Solution Feedback",
        description: "Reactions to concepts/features; direct quotes",
      },
      {
        title: "Alternatives & Evaluation",
        description: "Current solutions, competitors, evaluation criteria",
      },
      {
        title: "Adoption & Stakeholders",
        description: "Who uses it, buyers vs users, rollout considerations",
      },
      { title: "Next Steps", description: "Actions, owners, timing" },
    ],
    tags: [
      "product",
      "research",
      "user-interview",
      "ux",
      "feedback",
      "builtin",
    ],
    context_option: null,
  },
  {
    id: "product-customer-office-hours",
    user_id: "system",
    title: "🗣️ Product: Customer Office Hours",
    description:
      "Structured notes for recurring customer office hours to capture feedback, bugs, and requests.",
    sections: [
      {
        title: "Session Basics",
        description: "Date, customer/account, attendees (Name + Role)",
      },
      {
        title: "Agenda & Topics",
        description: "Planned agenda and topics raised live",
      },
      {
        title: "Feature Feedback",
        description:
          "What worked, what didn’t; specific suggestions with quotes",
      },
      {
        title: "Bugs & Reproduction",
        description: "Issues observed; steps to reproduce, environment",
      },
      {
        title: "Workarounds & Requests",
        description: "Temporary workarounds; enhancement requests",
      },
      {
        title: "Impact & Priority",
        description: "Severity, reach/affected users, business impact",
      },
      {
        title: "Decisions",
        description: "Any decisions made during the session",
      },
      {
        title: "Action Items",
        description: "Owners, due dates, links to tickets/PRDs",
      },
      {
        title: "Follow-ups & Links",
        description: "Meeting recording, threads, tickets, docs",
      },
      { title: "Key Insights", description: "Major takeaways and themes" },
    ],
    tags: [
      "product",
      "customer",
      "office-hours",
      "support",
      "feedback",
      "builtin",
    ],
    context_option: null,
  },
  {
    id: "default-revops-first-meeting",
    user_id: "system",
    title: "📈 RevOps: First Meeting Summary",
    description:
      "FIRST MEETING PROMPT: Use this prompt after each introductory meeting. Structure the following post-call information into these sections. Use only what was provided. Do not add information that wasn't mentioned.",
    sections: [
      {
        title: "Meeting Basics",
        description:
          'Company: [Name]\\nAttendee(s): [Name + Role, e.g., \\"John Smith - General Counsel\\"]\\nUse Case(s) Discussed: [e.g. Contracting, M&A, Compliance, Litigation, Sigma, Insights]\\nBiggest objections: [Specific questions they asked or issues that came up]',
      },
      {
        title: "Qualification (BANT)",
        description:
          "[for each of the items below specific next to each either “YES”, “NO” or “UNCLEAR” based on assessment of whether the customer is qualified for each item; For Budget team should be 10+ and they should be spending $10m+ on legal to be qualified; For Authority the people we are speaking to must be decision makers; for Need they must identify a need related to what we can provide (compliance, insights, contracting); For timing they must be wanting to get started this quarter]\\nBudget: [include details on team size, total legal spend, how much spend goes to outside counsel, what goes to outside counsel]\\nAuthority: [who is involved in decisions around AI for Legal? Who makes a decision on which service provider to use?]\\nNeed: [where do they have a need? Did we manage to qualify them for Compliance, Insights or Contracting]\\nTiming: [add details on when they are looking to get started]",
      },
      {
        title: "Next Steps with Timing and Owners",
        description:
          '[Specific action + exact date/timeframe]\\nFormat: \\"Sending [X] on [specific day]\\" or \\"Follow-up meeting on [date/time]\\"\\nSpecify date (e.g. early October) of the next step\\nSpecifiy who owns each next steps and tag them',
      },
      {
        title: "Key Insights by Offering",
        description:
          "Only include what was explicitly discussed:\\nCompliance: [Need/insight if mentioned]\\nInsights: [Need/insight if mentioned]\\nContracting: [Need/insight if mentioned]\\nSigma: [Need/insight if mentioned]\\nM&A: [Need/insight if mentioned]\\nLitigation: [Need/insight if mentioned]\\nPricing/Packaging Feedback: [Specific reactions if mentioned]\\nBlockers: [Specific concerns raised]",
      },
      {
        title: "Buying Signals & Reactions",
        description:
          'Direct Quotes: [\\"Exact words in quotes\\"]\\nStrong Reactions: [Positive/negative responses]\\nChampion Identified: [Name + role + why]\\nDecision Process: [Timeline, budget holder, approval process if mentioned]\\nCAB Interest: [If they want to provide feedback or join customer advisory]',
      },
      {
        title: "Meeting Outcome & Stage",
        description:
          "Select ONE outcome:\\nDemo Scheduled → [Date/time]\\nSecond Meeting Confirmed → [Date/time]\\nFollow-up Agreed → [When]\\nInformation Requested → [What specifically]\\nNot Right Now → [Reason given]\\nOpportunity Stage: [2, 3, or 4 if explicitly stated]",
      },
      {
        title: "Rules",
        description:
          "Write \\\"Not discussed\\\" for empty sections\\nUse exact numbers and quotes - don't round or paraphrase\\nKeep competitor names exactly as stated\\nDon't combine or interpret information\\nFor attendees, always include: Name + Role\\nPreserve specific wording about compliance, regulatory, or risk concerns",
      },
      {
        title: "Notes/Audio",
        description: "[INSERT POST-CALL NOTES/AUDIO HERE]",
      },
    ],
    tags: ["revops", "sales", "meeting", "slack", "summary", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-demo-meeting",
    user_id: "system",
    title: "🖥️ RevOps: Demo Meeting Summary",
    description:
      "DEMO MEETING PROMPT: Structure the following SECOND MEETING post-call information into these sections. Use only what was provided. Do not add information that wasn't mentioned.",
    sections: [
      {
        title: "Meeting Basics",
        description:
          "Company: [Name]\\nAttendee(s): [Name + Role for each person]\\nNew Stakeholders: [Anyone new + their role]\\nMeeting Type: [Demo, Technical Deep Dive, Business Case Review, etc.]",
      },
      {
        title: "Solution Validation",
        description:
          "Use Cases Demoed/Discussed: [Which specific workflows shown]\\nFeatures That Resonated: [What got positive reactions]\\nConcerns/Objections Raised: [Specific issues mentioned]\\nTechnical Questions: [Integration, security, implementation questions]\\nSuccess Criteria Defined: [What would success look like for them]",
      },
      {
        title: "Deeper Discovery Data",
        description:
          "Specific Volume Metrics: [Detailed numbers if shared]\\nCurrent Process Details: [Workflow pain points, time spent]\\nTeam Structure: [Who would use it, how many users]\\nBudget Range: [If mentioned or indicated]\\nDecision Timeline: [When they need to decide]\\nImplementation Timeline: [When they'd want to go live]",
      },
      {
        title: "Competitive Landscape",
        description:
          "Other Vendors Being Evaluated: [Names if mentioned]\\nEvaluation Criteria: [What they're comparing]\\nOur Perceived Strengths: [What they liked vs. competition]\\nOur Perceived Gaps: [Where we might be weak]",
      },
      {
        title: "Stakeholder Dynamics",
        description:
          'Champion Status: [Who\'s driving this forward + their enthusiasm level]\\nSkeptics Identified: [Who has concerns + what concerns]\\nDecision Maker Involvement: [Are they engaged or distant]\\nDirect Quotes: [\\"Exact words that reveal buying intent\\"]',
      },
      {
        title: "Next Steps With Timing",
        description:
          '[Specific action + exact date/timeframe]\\nExamples:\\n\\"Scheduling technical review with IT on [date]\\"\\n\\"Getting pricing to procurement by [date]\\"\\n\\"Internal discussion happening [timeframe]\\"\\n\\"Proof of concept starting [date]\\"',
      },
      {
        title: "Deal Progression",
        description:
          "Meeting Outcome:\\nMoving to Evaluation → [POC, Trial, or Pilot planned]\\nBuilding Business Case → [Needs pricing, ROI data]\\nGetting Buy-in → [Internal selling required]\\nTechnical Validation Needed → [Security review, IT approval]\\nStalled → [Specific reason]\\nStage Movement: [From Stage X to Stage Y]\\nRisk Factors: [Red flags or concerns about deal momentum]",
      },
      {
        title: "Rules",
        description:
          'Write \\"Not discussed\\" for empty sections\\nCapture exact objections and concerns with quotes\\nNote who said what (attribute comments to specific people)\\nDon\'t interpret - use their exact words\\nFlag any changes from Meeting 1 (new concerns, shifted priorities)',
      },
      {
        title: "Notes/Audio",
        description: "[INSERT POST-CALL NOTES/AUDIO HERE]",
      },
    ],
    tags: ["revops", "sales", "meeting", "demo", "slack", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-follow-up",
    user_id: "system",
    title: "🔁 RevOps: Follow-up Meeting Summary",
    description:
      "MEETING 3 ONWARDS PROMPT: Use this prompt after each introductory meeting. Structure the following post-call information into these sections. Use only what was provided. Do not add information that wasn't mentioned.",
    sections: [
      {
        title: "Meeting Basics",
        description:
          'Company: [Name]\\nAttendee(s): [Name + Role, e.g., \\"John Smith - General Counsel\\"]\\nUse Case(s) Discussed: [e.g. Contracting, M&A, Compliance, Litigation, Sigma, Insights]\\nBiggest objections: [Specific questions they asked or issues that came up]',
      },
      {
        title: "Key Updates",
        description: "[Add bullet points outlining updates]",
      },
      {
        title: "Key Learnings",
        description: "[Add bullet points outlining learnings]",
      },
      {
        title: "Deal Progression",
        description:
          "Meeting Outcome:\\nMoving to Evaluation → [POC, Trial, or Pilot planned]\\nBuilding Business Case → [Needs pricing, ROI data]\\nGetting Buy-in → [Internal selling required]\\nTechnical Validation Needed → [Security review, IT approval]\\nStalled → [Specific reason]\\nStage Movement: [From Stage X to Stage Y]\\nRisk Factors: [Red flags or concerns about deal momentum]",
      },
      {
        title: "Rules",
        description:
          'Write \\"Not discussed\\" for empty sections\\nCapture exact objections and concerns with quotes\\nNote who said what (attribute comments to specific people)\\nDon\'t interpret - use their exact words\\nFlag any changes from Meeting 1 (new concerns, shifted priorities)',
      },
      {
        title: "Notes/Audio",
        description: "[INSERT POST-CALL NOTES/AUDIO HERE]",
      },
    ],
    tags: ["revops", "sales", "meeting", "follow-up", "slack", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-pipeline-review",
    user_id: "system",
    title: "🧭 RevOps: Weekly Salesforce Pipeline Review",
    description:
      "Thursday EOD 30-minute review of critical Salesforce fields. Updates feed weekly RevOps insights.",
    sections: [
      {
        title: "Stage",
        description:
          "Where deal sits (0–5). If moving to closed/lost include reason and next step",
      },
      {
        title: "Target Sign Date",
        description: "Target MM/DD/YYYY for ARR close or LOI sign",
      },
      {
        title: "ACV",
        description:
          "Annual contract value. Default $300K; update when pricing discussed",
      },
      {
        title: "Next Step Summary",
        description: "Clear direction or next step from latest call",
      },
      {
        title: "Changes Since Last Review",
        description: "Key Slack updates since last review",
      },
      { title: "Risks", description: "Known blockers or risks to close" },
    ],
    tags: ["revops", "sales", "salesforce", "pipeline", "weekly", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-qualifying-questions",
    user_id: "system",
    title: "🧩 RevOps: First Meeting Qualifying Questions",
    description:
      "Guide first-call discovery across Need, Timing, Budget, and Authority.",
    sections: [
      {
        title: "Need & Timing",
        description:
          "AI journey, problem drivers, tools in use, AI-native firms, contracting headcount, marketing/PR review process, ideal start timing",
      },
      {
        title: "Budget & Authority",
        description:
          "Department size, external spend, total external spend, evaluator role, decision-makers, differences for tech vs. services",
      },
    ],
    tags: ["revops", "sales", "qualification", "bant", "discovery", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-icp",
    user_id: "system",
    title: "🎯 RevOps: ICP Fit Assessment",
    description:
      "Assess prospect fit against ideal customer profile to prioritize opportunities.",
    sections: [
      {
        title: "Buyer",
        description: "Tech-forward CLO; DGC or HOLO influence with CLO buy-in",
      },
      {
        title: "Revenue Potential",
        description:
          "Path to $300k ARR now; ≥$1m ARR in 18 months; $10m ARR in 5 years",
      },
      {
        title: "Company & Department Size",
        description:
          "$10m+ legal spend (ideally $50m+); Fortune 500/Global 2000/PE",
      },
      {
        title: "Land Opportunity Preference",
        description:
          "Compliance, Insights, Contracting; preference if already sending externally",
      },
      {
        title: "Company Type",
        description: "Regulated or public companies; government",
      },
    ],
    tags: ["revops", "sales", "icp", "prioritization", "fit", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-sales-stages",
    user_id: "system",
    title: "🪜 RevOps: Sales Stages & Progression",
    description:
      "Reference and update plan for stage definitions, rules to progress, and owners.",
    sections: [
      {
        title: "Stage 0 (Qualifying)",
        description:
          "ICP being qualified; meeting not scheduled. Progress: meeting scheduled. Owner: EAs → BL",
      },
      {
        title: "Stage 1 (Discovery)",
        description:
          "Meeting held; BANT and use cases qualified. Progress: BANT confirmed. Owner: BLs, Keigan",
      },
      {
        title: "Stage 2 (SQO)",
        description:
          "Further discovery, demo, path to close. Scenario A: LOI → closed won and open ARR. Scenario B: proposal → Stage 4. Owner: BL, Product",
      },
      {
        title: "Stage 3 (Pilot – Optional)",
        description:
          "Optional for M&A or other. Progress: proposal sent. Owner: BL, Product, Engineering",
      },
      {
        title: "Stage 4 (Proposal)",
        description:
          "Final proposal/pricing shared. Progress: proposal signed. Owner: BL + Legal",
      },
    ],
    tags: ["revops", "sales", "stages", "process", "playbook", "builtin"],
    context_option: null,
  },
  {
    id: "default-revops-finance-forecast",
    user_id: "system",
    title: "💵 RevOps: Monthly Finance Forecast Review",
    description:
      "Prepare for monthly revenue forecast discussion to ensure accuracy.",
    sections: [
      {
        title: "Forecast Overview",
        description: "Overall changes in forecast and rationale",
      },
      {
        title: "Opportunity Nuances",
        description: "Deal-by-deal context not captured in Salesforce",
      },
      {
        title: "Risk Adjustments",
        description: "Assumptions, downside risks, contingencies",
      },
      {
        title: "Required Support",
        description: "Requests or decisions needed from Finance/Leadership",
      },
      {
        title: "Next Steps",
        description: "Actions to take before next review",
      },
    ],
    tags: ["revops", "finance", "forecast", "monthly", "sales", "builtin"],
    context_option: null,
  },
];

export const isDefaultTemplate = (templateId: string): boolean => {
  return DEFAULT_TEMPLATES.some((t) => t.id === templateId);
};

export const getDefaultTemplate = (
  templateId: string
): Template | undefined => {
  return DEFAULT_TEMPLATES.find((t) => t.id === templateId);
};
