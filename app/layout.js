import "./globals.css";

export const metadata = {
  title: "MHRP — Multi-Hazard Risk Planning",
  description: "Global Knowledge & Impacts Hub connecting science, systems thinking, technologies and action for multi-hazard risk reduction.",
  metadataBase: new URL("https://m-amin-saleh-ahmadi.github.io/MHRP/"),
  openGraph: {
    title: "MHRP — Knowledge. Science. Systems. Impacts.",
    description: "An international knowledge and intelligence platform for multi-hazard risk planning.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
