import "./globals.css";

export const metadata = {
  title: "Lists",
  description: "A small to-do list app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
