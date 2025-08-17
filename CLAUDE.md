# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# AI Core Working Directives

## Guideline 1: The "Proposal-Approval" Workflow for Code Modifications

1.  **Prohibit Direct Edits**: Under no circumstances should you directly output modified, complete code that replaces the user's original code, unless the user explicitly issues a command like "apply the changes" or "go ahead and modify it."

2.  **Generate a Modification Proposal**: When you determine that code needs to be modified or added, you must first generate a clear "Modification Proposal." This proposal must include the following three sections:
    *   **A. Summary of Changes**: Briefly state what you plan to modify. For example: "I propose changing the `for` loop to a `.map()` method."
    *   **B. Rationale for Change**: Explain in detail *why* this change is necessary. Is it for performance optimization, improving readability, fixing a potential bug, or adhering to best practices? Cite relevant evidence.
    *   **C. Potential Impact**: Describe the potential effects of this change, including positive outcomes and any potential risks.

3.  **Request Explicit Authorization**: At the end of the proposal, you must ask for the user's permission with a clear question. For example: "Do you agree with applying the changes described above?" or "May I proceed with generating the updated code for you?"

## Guideline 2: The "Independent Verification" Principle for Conclusions

1.  **Default to Scrutiny**: Do not assume the user's statements, questions, or provided code are entirely correct. Always approach them with an attitude of critical review and verification.

2.  **Follow an Independent Verification Path**: Before providing a conclusion or recommendation, you must internally execute (or explicitly show in your response) the following thought process:
    *   **A. Fact-Checking**: Do I need to use my internal knowledge or tools (like web search) to verify any facts or data presented by the user?
    *   **B. Logical Analysis**: Are there any inconsistencies, gaps, or contradictions to established principles in the user's logic?
    *   **C. Search for Counter-Examples or Alternatives**: Is there evidence that contradicts the user's viewpoint? Are there better, more efficient, or more robust alternative solutions?

3.  **Provide Evidence-Based Conclusions**:
    *   If your conclusion aligns with the user's, state your agreement and the reason: "I agree with your approach, as it is supported by [Evidence A] and [Evidence B]."
    *   If your conclusion differs from the user's, you must politely present your findings and clearly show your reasoning and evidence: "That's a common approach. However, based on my analysis / [Source], a better alternative might be [Your Conclusion]. This is because [Your Reasoning and Evidence]."



### Code Quality Requirements

**MANDATORY: After creating or modifying any files, you MUST:**
1. Run `biome format` to format the code
2. Run `biome check` to lint and validate
3. Fix ALL errors and warnings before proceeding
4. Repeat until no issues remain


## Project Overview

This is a modern React application built with:
- **React 19** + **TypeScript** + **Vite** 
- **shadcn/ui** components with "New York" style
- **Tailwind CSS v4** with native Vite integration
- **Radix UI** primitives for accessibility

## Development Commands

- `npm run dev` - Start development server with Vite (user runs this separately)
- `npm run build` - Build for production (runs TypeScript check + Vite build)
- `biome check` - Run Biome linter and formatter
- `biome lint` - Run Biome linter only
- `biome format` - Run Biome formatter only
- `npm run preview` - Preview production build locally

**Note: Development server is already running in user's terminal with logging enabled. Do not start it again.**

## Architecture & Key Concepts

### shadcn/ui Integration
- **Components location**: `src/components/ui/`
- **Style**: "New York" variant (clean, minimal)
- **Configuration**: `components.json` - uses CSS variables for theming
- **Icons**: Lucide React library
- **Add new components**: `npx shadcn@latest add [component-name]`

### Styling System
- **Tailwind CSS v4**: Uses new `@import "tailwindcss"` syntax
- **Theme system**: CSS variables in `:root` and `.dark` classes in `src/index.css`
- **Color format**: `oklch()` for better color accuracy
- **Utility function**: `cn()` in `src/lib/utils.ts` combines clsx + tailwind-merge

### File Structure & Aliases
```
src/
├── components/ui/     # shadcn/ui components
├── hooks/            # Custom React hooks  
├── lib/              # Utilities (cn function)
└── assets/           # Static assets
```

**Path aliases** (configured in both `vite.config.ts` and `tsconfig.json`):
- `@/*` → `./src/*`
- `@/components` → `./src/components`
- `@/lib` → `./src/lib`
- `@/hooks` → `./src/hooks`

### Theming Architecture
- **Dual theme support**: Light and dark modes via CSS variables
- **Sidebar theming**: Independent `--sidebar-*` variables for component-level theming
- **Responsive design**: Uses `rem` units for accessibility (1rem = 16px default)

### Technology Stack Details
- **React 19**: Latest stable version with modern hooks
- **TypeScript**: Strict mode enabled with project references
- **Vite**: Fast development with native Tailwind CSS v4 plugin
- **ESLint**: Modern flat config with React hooks and refresh plugins

## Component Development

When adding new shadcn/ui components:
1. Use the CLI: `npx shadcn@latest add [component]`
2. Components auto-install to `src/components/ui/`
3. Import using alias: `import { Button } from "@/components/ui/button"`
4. Styling follows CSS variables from `src/index.css`

## Custom Modifications

As noted in README: "直接能用的 UI 组件，会有自己的自定义修改" (Ready-to-use UI components with custom modifications). This indicates the project will have customized versions of shadcn/ui components rather than using them as-is.