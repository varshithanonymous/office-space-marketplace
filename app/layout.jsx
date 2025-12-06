export const metadata = {
  title: "Office Space Sales",
  description: "Scalable, secure, and high-performance web application for selling office spaces."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-100 text-gray-900">{children}</body>
    </html>
  );
}