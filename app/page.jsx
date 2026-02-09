// Build a simple Next.js App Router server component page.
// This page should only handle layout.
// Center the content vertically and horizontally.
// Use Tailwind CSS.
// Import and render a SearchBar component.
// No state, no fetch, no client logic here.

import SearchBar from "./components/SearchBar";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <SearchBar />
    </main>
  );
}
