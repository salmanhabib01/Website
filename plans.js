"use strict";

window.ATLAS_PLANS = {
  statements: {
    3: "In my first three years, I plan to develop my dissertation papers for journals and interview Canadian charity executives about specific program decisions. Alongside that work, I would pilot a study of how public employees review AI recommendations and prepare external funding proposals with research partners.",
    5: "By year five, I want to explain when a shift in nonprofit revenue changes the services people receive, and when a human reviewer can catch an error in an AI recommendation. I would connect filings with interviews and operating records, then use the pilot results to design larger studies with funders and agency partners."
  },
  years: [
    {
      year: 1, title: "Advance the dissertation papers",
      prompt: "Where can a financial record tell me what happened, and where do I need to ask someone why?",
      lines: [
        ["Nonprofit finance", "Revise the manuscripts on revenue mix and unrelated business activity for journal submission or revision. In the comparison of the two countries, document how U.S. and Canadian filings classify the same sources of income."],
        ["Interviews", "Develop the Canadian executive interview guide around two decisions. Ask about one program the charity launched or expanded and one it scaled back or declined."],
        ["AI governance", "Trace who can recommend an action, authorize it, override it, or review an appeal. Use those distinctions to design a task about a decision in public service."]
      ],
      output: "Two dissertation manuscripts advanced, an interview protocol, and a decision task ready for pilot design.",
      studies: [["fees","Revenue mix"],["business","Business income"],["ai","Human review"]]
    },
    {
      year: 2, title: "Follow a program decision",
      prompt: "What did the executive need to know before committing staff, accepting a grant, or setting a fee?",
      lines: [
        ["Canadian charities", "Seek ethics approval and invite 20 to 30 executives to take part in interviews. Ask how restricted gifts, staff capacity, and anticipated fees influenced one concrete choice. Compare each account with its charity’s financial history."],
        ["Fundraising", "Approach willing charities about annual donor renewal rates. With their permission, design an AFP Foundation application around what happens to giving when a program introduces a fee."],
        ["AI governance", "With a computing collaborator, pilot a fictional case in which the recommendation contains an identifiable error. Record whether reviewers detect it, request more evidence, or approve the action."]
      ],
      output: "Interview material for the paper on program decisions, a fundraising pilot proposal and an initial test of the human review task.",
      studies: [["programs","Program decisions"],["resilience","U.S. and Canadian filings"],["ai","AI governance"]]
    },
    {
      year: 3, title: "Bring the evidence together",
      prompt: "Do organizations with similar revenue histories make different choices about which programs to protect?",
      lines: [
        ["Manuscripts", "Bring the interview cases together in a paper about program decisions. Use the comparison of Form 990 and T3010 filings to revisit which revenue measures are comparable across countries."],
        ["Human oversight", "Refine measures of error detection and override after the pilot. Prepare an NSF Human-Centered Computing proposal with the institutional research office and a computing partner."],
        ["Research support", "Pursue an eligible ARNOVA research competition for interview work and an AFP Foundation application with a participating fundraising partner."]
      ],
      output: "A qualitative manuscript, a comparative finance manuscript in development, and grant proposals informed by pilot evidence.",
      studies: [["programs","Executive interviews"],["resilience","Revenue comparability"]]
    },
    {
      year: 4, title: "Test the findings in a second setting",
      prompt: "Does a review procedure work when a different office uses it, and does a charity’s budget capture the services it sustains?",
      lines: [
        ["AI governance", "Apply to NSF through an eligible U.S. university. With interested agencies, examine how the design of a human review screen changes the chance that an incorrect recommendation is caught before action."],
        ["Nonprofit finance", "Extend the study to U.S. arts organizations with an arts partner. Connect nonprofit filings to paid artist engagements and interview managers about which performances they could sustain."],
        ["Grant development", "Seek an eligible institutional lead and matching support for an NEA Research Grants in the Arts application built around artist employment or participation."]
      ],
      output: "An NSF submission and an arts research proposal, subject to partner participation and the programs’ terms.",
      studies: [["ai","Review authority"],["fees","Program spending"]]
    },
    {
      year: 5, title: "Return the findings to practitioners",
      prompt: "What could a nonprofit board or a public manager change after seeing the evidence?",
      lines: [
        ["Nonprofit finance", "Develop comparative case papers on how managers protect staffing or services when funding changes. Use paid engagements or participation records where partners can document them."],
        ["AI governance", "With funding and agency approval, extend the study of human review across participating offices. Examine both errors caught and how often sound recommendations are unnecessarily overturned."],
        ["Public use", "Develop a short guide for boards on interpreting a change in income mix, and an agency brief on where to place review authority. Ground each recommendation in the results the studies produce."]
      ],
      output: "Comparative manuscripts and practitioner briefs grounded in completed analyses.",
      studies: [["counter","Public service encounters"],["business","Business activity"],["ai","Human review"]]
    }
  ]
};
