import type { Metadata } from 'next'

type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const label = slug.replaceAll('-', ' ')
  return { title: `Empeñar ${label}`, description: `Descubre cuánto podrían prestarte por ${label} y compara opciones.` }
}
export default async function Page({ params }: Props) {
  const { slug } = await params
  const label = slug.replaceAll('-', ' ')
  return <main className="wrap"><h1>Empeñar {label}</h1><p>Valuación inicial, requisitos y opciones para empeñar {label}.</p></main>
}
