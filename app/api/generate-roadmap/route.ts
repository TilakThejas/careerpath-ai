import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { createFallbackRoadmap } from "./mockData";

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function POST(req: Request) {
  let body: any = {};
  // Note: ai.models.list() removed for production performance

  try {
    body = await req.json();
    
    // Define the prompt with a system instruction block
    const prompt = `
You are a Principal Technical Architect, Career Mentor, and Industry Curriculum Designer.

Create a highly personalized, industry-standard roadmap based on the following inputs:

Topic: ${body.topic}
Goal: ${body.goal}
Level: ${body.level}
Duration: ${body.duration}
Target Role: ${body.targetRole}
Experience: ${body.experience}

RULES:

1. The roadmap MUST be centered around the Topic.
2. The Target Role should influence the roadmap, but should not completely override the Topic.
3. If the Topic is a technology (Python, Embedded C, Storage Drives, AUTOSAR, React, C++, etc.), focus 80% on mastering the technology and 20% on career alignment.
4. If the Topic itself is a career path (AI Engineer, Data Scientist, ML Engineer, Cloud Architect, etc.), generate a complete career roadmap.
5. NEVER generate Artificial Intelligence content unless:

   * Topic is AI, Machine Learning, Deep Learning, Generative AI, Data Science
     OR
   * Target Role explicitly requires AI skills.
6. NEVER use generic words such as:

   * Fundamentals
   * Basics
   * Introduction
   * Overview
7. Weekly titles must be specific technical domains.
8. Every week must contain actionable skills.
9. Books, YouTube resources, projects, certifications and interview questions must be directly related to the Topic.
10. Roadmap should be realistic for the selected Duration.
11. Allocate roadmap progression based on duration.

For Beginner:
- First 40% = Core Topic Mastery
- Next 30% = Practical Projects
- Final 30% = Target Role Alignment

Do not introduce advanced target-role topics before the learner has mastered the topic fundamentals.
12. The Target Role should only influence the final 30-40% of the roadmap.
The first part of the roadmap must focus on mastering the Topic itself.
13. For "Get a Job" goals:
- Include Git, GitHub and Portfolio Building.
- Include Resume Preparation.
- Include LinkedIn Optimization.
- Include Interview Preparation milestones.

14. Include at least one industry-relevant project every 3 weeks.

QUALITY REQUIREMENTS:

* Beginner → Start from foundations and gradually increase difficulty.
* Intermediate → Skip beginner content.
* Advanced → Focus on architecture, optimization, debugging, deployment and industry practices.
* Working Professional → Include production-level concepts.
* Student → Include learning resources and portfolio projects.

Generate:

* Weekly Roadmap
* Key Concepts
* Recommended Books
* YouTube Resources
* Practice Projects
* Interview Preparation
* Daily Tasks
* Certifications
* Common Mistakes
* Final Outcome

Return JSON only.
`;


    // Updated AI configuration
    const aiConfig = {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          weeklyRoadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                week: { type: Type.STRING },
                title: { type: Type.STRING },
                topics: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["week", "title", "topics"]
            }
          },
          keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedBooks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { title: {type: Type.STRING}, author: {type: Type.STRING}, url: {type: Type.STRING} }, required: ["title", "author", "url"] }},
          youtubeResources: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { channelOrVideo: {type: Type.STRING}, description: {type: Type.STRING}, url: {type: Type.STRING} }, required: ["channelOrVideo", "description", "url"] }},
          practiceProjects: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, description: {type: Type.STRING} }, required: ["name", "description"] }},
          interviewPrep: { type: Type.ARRAY, items: { type: Type.STRING } },
          dailyTasks: { type: Type.ARRAY, items: { type: Type.STRING } },
          certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
          commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
          finalOutcome: { type: Type.STRING },
        },
        required: ["weeklyRoadmap", "keyConcepts", "recommendedBooks", "youtubeResources", "practiceProjects", "interviewPrep", "dailyTasks", "certifications", "commonMistakes", "finalOutcome"],
      },
    };

    let responseText = "";
    const modelToUse = (body.model || "gemini-1.5-flash").replace("models/", "");

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: `models/${modelToUse}`,
          contents: prompt,
          config: aiConfig,
        });

        responseText = typeof response.text === 'function' ? response.text() : (response.text || "");
        
        // Clean JSON formatting
        const cleanedJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
        const roadmap = JSON.parse(cleanedJson);
        
        if (!roadmap.keyConcepts || roadmap.keyConcepts.length < 3) {
          throw new Error("Insufficient detail");
        }

        return NextResponse.json({ roadmap, source: "gemini" });
      } catch (error: any) {
        if (error.status === 429) {
          console.warn("Quota exceeded, backing off...");
          await new Promise(r => setTimeout(r, 10000 * attempt));
          continue; 
        }
        if (attempt === 3) throw error;
        await new Promise(r => setTimeout(r, 2000));
      }
    }
  } catch (error) {
    console.error("GEMINI FAILED:", error);
    // ALWAYS return a JSON response so the frontend handles it gracefully
    return NextResponse.json(
      { 
        roadmap: createFallbackRoadmap(body?.topic || "Technology"),
        source: "fallback",
      },
      { status: 200 } 
    ); 
  }
}