"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Loader2, Copy, Check, Lightbulb, Search } from "lucide-react"

interface ExplanationResponse {
  explanation: string
  example?: string
  analogy?: string
  keyPoints?: string[]
}

export function ConceptExplainer() {
  const [topic, setTopic] = useState("")
  const [explanation, setExplanation] = useState<ExplanationResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!topic.trim()) {
      setError("Please enter a topic or concept to explain.")
      return
    }

    setIsLoading(true)
    setError("")
    setExplanation(null)

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic: topic.trim() }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate explanation")
      }

      const data = await response.json()
      setExplanation(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = async () => {
    if (!explanation) return

    const textToCopy = `Topic: ${topic}\n\nExplanation: ${explanation.explanation}${
      explanation.example ? `\n\nExample: ${explanation.example}` : ""
    }${explanation.analogy ? `\n\nAnalogy: ${explanation.analogy}` : ""}`

    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text:", err)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Lightbulb className="h-8 w-8 text-accent" />
          <h1 className="text-4xl font-bold text-foreground">Instant Concept Explainer</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {
            "Instant Concept Explainer (Beta) is an AI-powered educational app that instantly provides clear explanations and simple examples to help learners understand any topic."
          }
        </p>
      </div>

      {/* Input Form */}
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            What would you like to understand?
          </CardTitle>
          <CardDescription>Enter any topic, concept, or question you'd like explained</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="e.g., quantum physics, blockchain, photosynthesis..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="flex-1 text-lg py-6"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading || !topic.trim()} className="px-8 py-6 text-lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Explaining...
                  </>
                ) : (
                  "Explain"
                )}
              </Button>
            </div>
          </form>

          <div className="mt-4 p-4 bg-muted/30 rounded-lg border">
            <p className="text-sm text-muted-foreground text-center">
              🧠 <strong>How it works:</strong> Simply type any topic or concept above and get instant, clear
              explanations with examples and analogies. Perfect for students, professionals, or anyone curious about
              learning something new!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Explanation Display */}
      {explanation && (
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
            <div className="space-y-1">
              <CardTitle className="text-2xl">{topic}</CardTitle>
              <CardDescription>AI-generated explanation</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={copyToClipboard} className="gap-2 bg-transparent">
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Main Explanation */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">Explanation</h3>
              <p className="text-foreground leading-relaxed text-lg">{explanation.explanation}</p>
            </div>

            {/* Example */}
            {explanation.example && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-3 text-foreground flex items-center gap-2">
                  <Badge variant="secondary">Example</Badge>
                </h3>
                <p className="text-foreground leading-relaxed">{explanation.example}</p>
              </div>
            )}

            {/* Analogy */}
            {explanation.analogy && (
              <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                <h3 className="text-lg font-semibold mb-3 text-foreground flex items-center gap-2">
                  <Badge variant="outline" className="border-accent text-accent">
                    Analogy
                  </Badge>
                </h3>
                <p className="text-foreground leading-relaxed">{explanation.analogy}</p>
              </div>
            )}

            {/* Key Points */}
            {explanation.keyPoints && explanation.keyPoints.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">Key Points</h3>
                <ul className="space-y-2">
                  {explanation.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-border">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">Powered by Gemini AI • Built with Next.js</p>
          <p className="text-sm text-muted-foreground">© 2025 Instant Concept Explainer. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">
            Contact us:{" "}
            <a href="mailto:instantexplainer@example.com" className="text-accent hover:underline">
              instantexplainer@example.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}
