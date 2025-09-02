import { type NextRequest, NextResponse } from "next/server"

// This will be replaced with actual Gemini AI integration once connected
export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json()

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json({ error: "Please provide a valid topic to explain." }, { status: 400 })
    }

    // Check if Google AI integration is available
    const geminiApiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY

    if (!geminiApiKey) {
      return NextResponse.json(
        {
          error:
            "Google AI integration not configured. Please add the Google AI integration in Project Settings to use Gemini AI for explanations.",
        },
        { status: 500 },
      )
    }

    // Use Gemini AI to generate explanation
    const { GoogleGenerativeAI } = await import("@google/generative-ai")
    const genAI = new GoogleGenerativeAI(geminiApiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    const prompt = `Explain the concept "${topic}" in a clear, concise way that anyone can understand. 

Please provide:
1. A clear, comprehensive explanation of the concept (2-3 paragraphs)
2. A concrete, real-world example that illustrates the concept
3. A simple analogy that helps make the concept more relatable
4. 3-5 key points about the concept

Format your response as valid JSON with this exact structure:
{
  "explanation": "Your explanation here",
  "example": "Your example here", 
  "analogy": "Your analogy here",
  "keyPoints": ["Point 1", "Point 2", "Point 3"]
}

Make sure the JSON is properly formatted and valid.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    let text = response.text()

    // Remove any markdown formatting or extra text
    text = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim()

    // Find JSON object in the response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      text = jsonMatch[0]
    }

    try {
      // Try to parse as JSON
      const parsedResponse = JSON.parse(text)

      // Validate and clean the response structure
      const cleanResponse = {
        explanation: parsedResponse.explanation || text,
        example: parsedResponse.example || null,
        analogy: parsedResponse.analogy || null,
        keyPoints: Array.isArray(parsedResponse.keyPoints) ? parsedResponse.keyPoints : [],
      }

      return NextResponse.json(cleanResponse)
    } catch (parseError) {
      console.log("[v0] JSON parsing failed, processing as plain text:", parseError)

      // Try to extract structured information from plain text
      const lines = text.split("\n").filter((line) => line.trim())
      const explanation = text
      let example = null
      let analogy = null
      let keyPoints: string[] = []

      // Look for common patterns in the text
      const exampleMatch = text.match(/(?:Example|For example)[:\-\s]+(.*?)(?:\n\n|\n[A-Z]|$)/is)
      if (exampleMatch) {
        example = exampleMatch[1].trim()
      }

      const analogyMatch = text.match(/(?:Analogy|Think of it like|It's like)[:\-\s]+(.*?)(?:\n\n|\n[A-Z]|$)/is)
      if (analogyMatch) {
        analogy = analogyMatch[1].trim()
      }

      // Extract bullet points or numbered lists as key points
      const bulletPoints = text.match(/(?:^|\n)[-*\d.]\s+(.+)/gm)
      if (bulletPoints) {
        keyPoints = bulletPoints.map((point) => point.replace(/^[-*\d.\s]+/, "").trim()).slice(0, 5)
      }

      return NextResponse.json({
        explanation: explanation,
        example: example,
        analogy: analogy,
        keyPoints: keyPoints,
      })
    }
  } catch (error) {
    console.error("Error generating explanation:", error)

    if (error instanceof Error && error.message.includes("API key")) {
      return NextResponse.json(
        { error: "Google AI API key is invalid. Please check your integration settings." },
        { status: 500 },
      )
    }

    return NextResponse.json({ error: "Failed to generate explanation. Please try again." }, { status: 500 })
  }
}
