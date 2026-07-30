import { useState, useEffect } from "react"

export interface DatosEmpresa {
  nombreEmpresa: string;
  sloganEmpresa: string;
  logotipo: string;
  banner: string;
  telefono: string;
  whatsapp: string;
  facebook: string;
  instagram: string;
  tiktok: string;
}

export function BannerEmpresa() {
  // 1. Cambiamos el estado de un arreglo [] a un objeto que inicia en null
  const [datosEmpresa, setDatosEmpresa] = useState<DatosEmpresa | null>(null)

  useEffect(() => {
    fetch("https://janus-pos.softnam-gt.workers.dev/")
      .then((res) => res.json())
      .then((data) => {
        // 2. Asignamos directamente el objeto JSON
        const empresa = data.config as DatosEmpresa
        setDatosEmpresa(empresa)
      })
  }, [])

  return (
    <div className="w-full my-4">
      {/* 3. Evaluamos si datosEmpresa ya no es null */}
      {datosEmpresa ? (
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg border border-slate-200/80">
          {/* Imagen de Fondo (Banner) */}
          <img
            src={datosEmpresa.banner}
            alt={`Banner de ${datosEmpresa.nombreEmpresa}`}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Capa Oscura (Gradient Overlay) */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-950/40" />

          {/* Contenido Principal */}
          <div className="relative z-10 h-full p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
            
            {/* Sección Izquierda: Logo, Nombre y Slogan */}
            <div className="flex items-center gap-5 text-center md:text-left">
              {datosEmpresa.logotipo && (
                <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-2xl overflow-hidden bg-white/10 backdrop-blur-md p-2 border border-white/20 shadow-md shrink-0">
                  <img
                    src={datosEmpresa.logotipo}
                    alt={datosEmpresa.nombreEmpresa}
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
              )}

              <div className="flex flex-col gap-1">
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-white drop-shadow-sm">
                  {datosEmpresa.nombreEmpresa}
                </h1>
                <p className="text-sm md:text-base text-slate-200 font-medium max-w-lg leading-relaxed">
                  {datosEmpresa.sloganEmpresa}
                </p>
              </div>
            </div>

            {/* Sección Derecha: Contacto y Redes Sociales */}
            <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
              {/* Botones de Contacto Directo */}
              <div className="flex flex-wrap justify-center md:justify-end gap-2">
                {datosEmpresa.telefono && (
                  <a
                    href={`tel:${datosEmpresa.telefono}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl text-xs font-semibold transition-all hover:scale-[1.02]"
                  >
                    <svg className="w-4 h-4 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>{datosEmpresa.telefono}</span>
                  </a>
                )}

                {datosEmpresa.whatsapp && (
                  <a
                    href={`https://wa.me/${datosEmpresa.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-600/80 hover:bg-emerald-600 backdrop-blur-md rounded-xl text-xs font-semibold transition-all hover:scale-[1.02]"
                  >
                    <svg className="w-4 h-4 text-emerald-100" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              {/* Redes Sociales (Se ocultan automáticamente si vienen vacías como instagram o tiktok) */}
              <div className="flex items-center gap-3 mt-1">
                {datosEmpresa.facebook && (
                  <a
                    href={datosEmpresa.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-slate-200 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                )}

                {datosEmpresa.instagram && (
                  <a
                    href={datosEmpresa.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-slate-200 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}

                {datosEmpresa.tiktok && (
                  <a
                    href={datosEmpresa.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg text-slate-200 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.32 1.54-1.33 2.54-.01 1.25.75 2.42 1.91 2.88 1.08.43 2.37.21 3.23-.52.72-.61 1.15-1.52 1.16-2.48.01-4.89.01-9.79.01-14.68z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* Estado de Carga (Skeleton) */
        <div className="w-full h-64 md:h-80 rounded-2xl bg-slate-200 animate-pulse border border-slate-100" />
      )}
    </div>
  )
}