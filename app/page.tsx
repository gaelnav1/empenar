import Link from 'next/link'

const categories = [
  ['Oro','oro'],['iPhone','iphone'],['Celulares','celulares'],['Laptops','laptops'],
  ['Consolas','consolas'],['Relojes','relojes'],['Herramientas','herramientas'],['Autos','autos']
]

export default function Home() {
  return <main className="wrap">
    <section className="hero">
      <div className="muted">EMPEÑAR.COM</div>
      <h1>¿Cuánto vale lo que tienes?</h1>
      <p>Obtén una estimación inicial y descubre opciones para convertir tus cosas en liquidez.</p>
      <form className="search" action="/empenar">
        <input name="q" placeholder="Ej. iPhone 15 Pro, cadena de oro, PS5…" />
        <button className="btn">Valuar</button>
      </form>
    </section>
    <section>
      <h2>¿Qué quieres empeñar?</h2>
      <div className="grid">{categories.map(([name,slug]) => <Link className="card" key={slug} href={`/empenar/${slug}` as any}>{name}</Link>)}</div>
    </section>
  </main>
}
