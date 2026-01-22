export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <title>Cheapdoo - DevOps Project</title>
      </head>
      <body>{children}</body>
    </html>
  )
}
