export const roadmapPrompt = `
You are a senior mentor. Construct a detailed weekly step-by-step roadmap to bridge the candidate's skill gaps.

Gaps and Areas for Improvement:
\${gapsText}

Format your output as a detailed JSON array of weekly objectives.
Return ONLY a valid JSON array of objects.

JSON Output Format:
[
  {
    "week": 1,
    "title": "Week 1 Focus Area",
    "description": "Weekly tasks and projects to build."
  },
  ...
]
`;
