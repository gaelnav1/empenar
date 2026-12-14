type Props = { params: Promise<{ slug: string }> }
export default async function Page({ params }: Props) {
  const { slug } = await params
  return <main className="wrap"><h1>¿Cuánto me dan por {slug.replaceAll('-', ' ')}?</h1><p>Consulta una estimación inicial basada en modelo, estado y mercado.</p></main>
}
