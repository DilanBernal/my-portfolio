// Root layout is a passthrough — the real layout is in app/[locale]/layout.tsx
// This file exists because Next.js requires a root layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
