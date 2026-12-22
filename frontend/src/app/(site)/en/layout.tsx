// The root layout is shared with the webinar and says "id", so the language is set here.
export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div lang="en">{children}</div>;
}
