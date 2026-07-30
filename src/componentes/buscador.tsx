import { useState, type ChangeEvent } from "react"

// Definimos la interfaz del producto (ajusta los campos según tu modelo)
export interface Producto {
  id: string | number
  nombre: string
  // ... otros campos
}

interface BarraBusquedaProps {
  productosOriginales: Producto[], // Mantiene la lista completa intacta
  setProductosFiltrados: any
}

export function BarraBusqueda({ 
  productosOriginales, 
  setProductosFiltrados 
}: BarraBusquedaProps) {
  const [palabraBusqueda, setPalabraBusqueda] = useState<string>("")

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const valor = e.target.value
    setPalabraBusqueda(valor)

    // Filtrar sobre la lista original
    const filtrados = productosOriginales.filter((prod) =>
      prod.nombre.toLowerCase().includes(valor.toLowerCase())
    )

    setProductosFiltrados(filtrados)
  }

  const handleClear = () => {
    setPalabraBusqueda("")
    setProductosFiltrados(productosOriginales)
  }

  return (
    <div className="relative w-full max-w-md my-4">
      {/* Icono de Lupa (SVG) */}
      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
        <svg 
          className="w-4 h-4" 
          aria-hidden="true" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 20 20"
        >
          <path 
            stroke="currentColor" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" 
          />
        </svg>
      </div>

      {/* Input principal */}
      <input
        type="text"
        value={palabraBusqueda}
        onChange={handleSearch}
        placeholder="Buscar productos..."
        className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-400 shadow-sm"
      />

      {/* Botón 'X' para limpiar la búsqueda cuando hay texto */}
      {palabraBusqueda && (
        <button
          onClick={handleClear}
          type="button"
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}