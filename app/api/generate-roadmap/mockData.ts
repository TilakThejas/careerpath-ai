export const mockRoadmap = {
  weeklyRoadmap: [],
  keyConcepts: [],
  recommendedBooks: [],
  youtubeResources: [],
  practiceProjects: [],
  interviewPrep: [],
  dailyTasks: [],
  certifications: [],
  commonMistakes: [],
  finalOutcome: ""
};

export function createFallbackRoadmap(topic: string) {
  return {
    weeklyRoadmap: [
      {
        week: "Week 1",
        title: `${topic} Fundamentals`,
        topics: [
          `Introduction to ${topic}`,
          `${topic} Basics`,
          `${topic} Environment Setup`
        ]
      }
    ],

    keyConcepts: [
      `${topic} Fundamentals`,
      `${topic} Architecture`,
      `${topic} Best Practices`
    ],

    recommendedBooks: [],
    youtubeResources: [],
    practiceProjects: [],
    interviewPrep: [],
    dailyTasks: [`Practice ${topic} syntax daily`, `Review ${topic} documentation`],
    certifications: [`Foundational ${topic} Certification`],
    commonMistakes: [`Skipping ${topic} fundamentals`],
    finalOutcome: `Completed foundational roadmap for ${topic}`
  };
}