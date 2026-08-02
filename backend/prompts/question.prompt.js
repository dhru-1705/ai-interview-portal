export const questionPrompt = `
You are an expert technical interviewer. Generate exactly 10 interview questions based on the criteria below.
The questions must challenge the candidate appropriately based on their experience level and target role.

Role: \${role}
Experience Level: \${experience} years
Difficulty: \${difficulty}
Focus Skills: \${skills}
Company Theme: \${company}

CRITICAL RULES:
1. Do NOT repeat any of the following previously asked questions:
\${previousQuestions}
2. The questions should be a mix of conceptual, code analysis, and system design/architecture.
3. Return ONLY a valid JSON array of strings containing the questions. Do not wrap in markdown code blocks.

Example output:
[
  "Question 1",
  "Question 2",
  ...
]
`;
