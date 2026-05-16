import "./globals.css";

export const metadata = {
  title: "Flavor Haven - Best Restaurant in Town",
  description: "Experience culinary excellence at Flavor Haven. Delicious food, great ambiance, and unforgettable memories.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}