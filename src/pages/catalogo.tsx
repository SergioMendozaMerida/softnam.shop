import React, { useState, useEffect } from 'react';

interface Producto {
  categoria: string,
  descripcion: string,
  enOferta: boolean,
  esAdquirible: boolean,
  id: string,
  imagen: string,
  marca: string,
  nombre: string,
  precio: number,
  precioOferrta: number,
  presentacion: string
}

function Catalogo() {
  const [productos, setProductos] = useState<Producto[]>([])

  useEffect(() => {
    fetch("https://janus-pos.softnam-gt.workers.dev/")
    .then((res) => res.json())
    .then(data => {
      console.log(data)
      setProductos(data.productos)
    })
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Catálogo de Productos</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productos.map((p: Producto) => (
          <div 
            key={p.id} 
            className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Contenedor de Imagen y Badges */}
              <div className="relative h-48 w-full bg-gray-50 overflow-hidden">
                <img 
                  src={p.imagen || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQknyP7Pp69EMRRvcMPZbUjDkv_RD4ipQO7IzepV6Qn7ulsoq_6JfgB2d4&s=10"} 
                  alt={p.nombre}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges superiores */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {p.enOferta && (
                    <span className="bg-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
                      Oferta
                    </span>
                  )}
                  {!p.esAdquirible && (
                    <span className="bg-gray-800 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
                      Agotado
                    </span>
                  )}
                </div>
              </div>

              {/* Información del producto */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-medium uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {p.categoria}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    {p.marca}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1" title={p.nombre}>
                  {p.nombre}
                </h3>
                
                <p className="text-xs text-gray-400 font-medium mb-2">
                  Presentación: {p.presentacion}
                </p>

                <p className="text-sm text-gray-600 line-clamp-2 mb-4 h-10" title={p.descripcion}>
                  {p.descripcion}
                </p>
              </div>
            </div>

            {/* Footer de la tarjeta con Precios y Acción */}
            <div className="p-4 pt-0 border-t border-gray-50 mt-auto">
              <div className="flex items-baseline justify-between my-3">
                {p.enOferta ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-extrabold text-red-600">
                      Q{p.precioOferrta.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      Q{p.precio.toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span className="text-xl font-extrabold text-gray-900">
                    Q{p.precio.toFixed(2)}
                  </span>
                )}
              </div>

              <button
                disabled={!p.esAdquirible}
                className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                  p.esAdquirible
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {p.esAdquirible ? "Agregar al carrito" : "No disponible"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Catalogo