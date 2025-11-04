export const metadata = {
  title: 'Aaj ka hisaab kidhar gaya? 😩',
  description: 'The everyday struggle of managing stock manually',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
