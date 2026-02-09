import "./globals.css";

export const metadata = {
  title: "Weather App",
  description: "A simple weather app built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-100 to-blue-300 min-h-screen">
        {children}
      </body>
    </html>
  );
}
