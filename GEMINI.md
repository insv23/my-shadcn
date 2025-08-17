# GEMINI.md

## Project Overview

This is a React project bootstrapped with Vite. It uses TypeScript and Tailwind CSS. The primary purpose of this project is to build and customize UI components, likely based on shadcn/ui. The project is set up with a standard Vite project structure, with source files in the `src` directory.

### Key Technologies:

*   **Framework:** React
*   **Build Tool:** Vite
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **UI Components:** shadcn/ui, radix-ui
*   **Icons:** lucide-react

## Building and Running

To get the project up and running, use the following commands:

*   **Install dependencies:**
    ```bash
    npm install
    ```
*   **Run the development server:**
    ```bash
    npm run dev
    ```
*   **Build for production:**
    ```bash
    npm run build
    ```
*   **Lint the code:**
    ```bash
    npm run lint
    ```

## Development Conventions

*   **Component Structure:** Components are organized in the `src/components` directory. The `ui` subdirectory contains the shadcn/ui components.
*   **Styling:** Tailwind CSS is used for styling. The `tailwind.config.js` file contains the Tailwind configuration.
*   **Path Aliases:** The project uses a path alias `@` which points to the `src` directory. This is configured in `vite.config.ts` and `tsconfig.json`.
*   **UI Components:** The project uses shadcn/ui components, which are highly customizable and accessible. The `sidebar.tsx` component is a good example of a well-structured and feature-rich component.
*   **Hooks:** Custom hooks are placed in the `src/hooks` directory. For example, `use-mobile.ts` is used to detect if the user is on a mobile device.
*   **Utilities:** Utility functions are located in the `src/lib` directory. For example, `utils.ts` contains the `cn` function for merging Tailwind classes.
