# Instant Concept Explainer (Beta)

## 📘 Overview
**Instant Concept Explainer** is an AI-powered educational app designed to help learners quickly understand complex topics. By typing in any concept, users receive clear explanations and simple examples that make learning easier and faster.

🔗 **Live App:** [Instant Concept Explainer](https://vercel.com/netsamind-4823s-projects/v0-instant-concept-explainer)

## 🎯 Purpose
The purpose of this app is to make education more accessible by providing instant, simplified explanations for any subject. It is especially useful for students who struggle with textbooks or need quick clarity during study sessions.

## 🚀 Features
- Instant explanations for any topic  
- Simplified examples and analogies  
- Clean, easy-to-use interface  
- AI-powered responses  

## 🛠️ Technology Used
- **Frontend:** Next.js 14 with App Router  
- **Backend / AI:** Gemini AI  
- **Styling:** Tailwind CSS  
- **Deployment:** Vercel  
- **Language:** TypeScript  

## 📌 Future Improvements
- Add personalized quizzes for practice  
- Support diagrams and visual explanations  
- Multi-language support  

## 🏷️ Status
This is the **Beta version**, created as part of an academic project to demonstrate how AI can enhance learning.

---

## 🗂️ Project Structure

### Root Configuration Files
- **`package.json`** - Lists all libraries and dependencies and defines build scripts  
- **`tsconfig.json`** - TypeScript compilation settings and rules  
- **`next.config.mjs`** - Next.js framework configuration and optimizations  
- **`components.json`** - Configuration for the shadcn/ui component library  
- **`.gitignore`** - Specifies files to ignore when syncing to GitHub  
- **`README.md`** - Project documentation  

### Frontend Structure

#### `app/` folder (Next.js App Router)
- **`layout.tsx`** - Main wrapper for the app (fonts, theme provider, analytics, metadata)  
- **`page.tsx`** - Homepage displaying the main ConceptExplainer component  
- **`globals.css`** - Global styles for light/dark modes  

#### `components/` folder
- **`concept-explainer.tsx`** - Main component with input form, explanation display, and copy functionality  
- **`theme-provider.tsx`** - Handles light/dark theme switching  
- **`ui/` folder** - Pre-built UI components from shadcn/ui library  

#### `hooks/` folder
- **`use-mobile.tsx`** - Detects if the user is on a mobile device  
- **`use-toast.ts`** - Displays notification messages  

#### `lib/` folder
- **`utils.ts`** - Utility functions, including `cn()` for combining CSS classes  

### Backend Structure

#### `app/api/` folder
- **`explain/route.ts`** - API endpoint that receives topic requests, calls Gemini AI, and returns formatted explanations  

### How It Works Together
1. User visits the site → `layout.tsx` loads the app shell  
2. Homepage renders → `page.tsx` displays the `ConceptExplainer` component  
3. User types a topic → Form in `concept-explainer.tsx` captures input  
4. Submit triggers API call → Frontend sends request to `/api/explain`  
5. AI processes request → `route.ts` calls Gemini AI and formats the response  
6. Explanation displays → Component shows the AI-generated explanation with copy functionality
