import type { Metadata } from 'next'
import './styles.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://empeñar.com'),
  title: { default: 'Empeñar.com', template: '%s | Empeñar.com' },
  description: 'Descubre cuánto podrían prestarte por tus cosas y compara opciones para empeñarlas.'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-MX"><body>{children}</body></html>
}
