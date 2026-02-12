import { Header } from './components/Header'
import { Gallery } from './components/Gallery'

function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 selection:bg-stone-200">
      <Header />
      <main className="w-full">
        <Gallery />
      </main>
      <footer className="text-center py-12 bg-stone-100 border-t border-stone-200 text-stone-500 text-[10px] tracking-[0.4em] uppercase font-light">
        <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default App
