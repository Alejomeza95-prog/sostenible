import React, { useState } from 'react';
import { Leaf, Mountain, TreePine, Droplet, Info, Map as MapIcon, Waves, Flame, Trees, Droplets } from 'lucide-react';
import ColombiaMap from './components/Map';
import { LocationType } from './types';

export default function App() {
  const [filters, setFilters] = useState<Record<LocationType, boolean>>({
    paramo: true,
    nevado: true,
    reserva: true,
    selva: true,
    laguna: true,
    exploracion: true,
    maritima: true,
  });
  const [showHeatmap, setShowHeatmap] = useState(false);

  const toggleFilter = (type: LocationType) => {
    setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  return (
    <div className="flex flex-col w-full h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden select-none">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-700 shadow-lg shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white shrink-0">
            <MapIcon size={18} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold tracking-tight leading-tight">ECO-LOMBIA <span className="text-slate-500 font-normal hidden sm:inline">| Eco-Exploration Monitor</span></h1>
            <span className="text-[10px] text-blue-400 font-mono mt-0.5">Powered By Diego Narváez Meza E-mail: diegoalejandro.narvaezmeza95@gmail.com</span>
          </div>
        </div>
        <div className="flex space-x-4">
          <div className="hidden md:flex items-center bg-slate-800 rounded-md px-3 py-1 border border-slate-700 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            SISTEMA OPERATIVO: ONLINE
          </div>
          <button 
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`flex items-center space-x-2 px-4 py-1.5 rounded text-sm font-medium transition-colors shadow-inner border ${showHeatmap ? 'bg-orange-600 hover:bg-orange-500 border-orange-500 text-white' : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-300'}`}
          >
            <Flame size={16} />
            <span>Mapa de Calor</span>
          </button>
        </div>
      </header>

      {/* Main Interface */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Sidebar: Environmental Layers */}
        <aside className="w-full lg:w-72 bg-slate-900/50 border-r border-slate-800 p-5 flex flex-col space-y-6 overflow-y-auto shrink-0 z-10 hidden md:flex">
          <div>
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Zonas Protegidas</h2>
            
            <div className="space-y-3">
              <FilterCheckbox 
                label="Páramos" 
                icon={<div className="w-3 h-3 bg-emerald-500 rounded-sm" />}
                checked={filters.paramo} 
                onChange={() => toggleFilter('paramo')} 
              />
              <FilterCheckbox 
                label="Nevados" 
                icon={<div className="w-3 h-3 bg-blue-400 rounded-sm" />}
                checked={filters.nevado} 
                onChange={() => toggleFilter('nevado')} 
              />
              <FilterCheckbox 
                label="Reservas Naturales" 
                icon={<div className="w-3 h-3 bg-lime-500 rounded-sm" />}
                checked={filters.reserva} 
                onChange={() => toggleFilter('reserva')} 
              />
              <FilterCheckbox 
                label="Selvas Tropicales" 
                icon={<Trees size={14} className="text-green-800" />}
                checked={filters.selva} 
                onChange={() => toggleFilter('selva')} 
              />
              <FilterCheckbox 
                label="Cuerpos de Agua (Lagunas)" 
                icon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
                    <path d="M22 15C22 18.3137 17.5228 21 12 21C6.47715 21 2 18.3137 2 15C2 11.6863 6.47715 9 12 9C17.5228 9 22 11.6863 22 15Z"/>
                    <path d="M7 15C7 16.6569 9.23858 18 12 18C14.7614 18 17 16.6569 17 15"/>
                  </svg>
                }
                checked={filters.laguna} 
                onChange={() => toggleFilter('laguna')} 
              />
              <FilterCheckbox 
                label="Exploración Terrestre" 
                icon={<div className="w-3 h-3 bg-slate-400 rounded-sm" />}
                checked={filters.exploracion} 
                onChange={() => toggleFilter('exploracion')} 
              />
              <FilterCheckbox 
                label="Exploración Marítima" 
                icon={<Waves size={14} className="text-blue-400" />}
                checked={filters.maritima} 
                onChange={() => toggleFilter('maritima')} 
              />
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Impacto Ambiental</h2>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Alto Riesgo (Páramos/Nevados)</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[100%] shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Riesgo Moderado (Tradicional)</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-yellow-500 h-full w-[45%] shadow-[0_0_8px_rgba(234,179,8,0.5)]"></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Bajo Impacto (Intervenidas/Offshore)</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full w-[25%] shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto p-4 bg-blue-900/10 rounded-lg border border-blue-500/20">
            <p className="text-[11px] text-blue-300 leading-relaxed font-mono">
              * El modelo evalúa áreas de afectación utilizando coordenadas geográficas y tipificación ecosistémica para prever riesgos de contaminación.
            </p>
          </div>
        </aside>

        {/* Center: Interactive Map */}
        <section className="flex-1 relative bg-slate-950 flex flex-col min-h-[500px]">
          {/* z-index on leaflet needs to be handled via tailwind class or inline styles to not overlap header */}
          <div className="absolute inset-0 z-0">
            <ColombiaMap filters={filters} showHeatmap={showHeatmap} />
          </div>

          {/* Map Overlay Decorators (From Design HTML) */}
          <div className="absolute top-6 left-6 p-3 bg-slate-900/80 backdrop-blur rounded border border-slate-700 text-xs font-mono text-slate-300 pointer-events-none hidden lg:block shadow-lg">
            SISTEMA DE REFERENCIA<br/>
            WGS 84 / GEO EPSG:4326
          </div>
        </section>

      </main>

      {/* Bottom Status Bar */}
      <footer className="h-8 bg-slate-900 border-t border-slate-800 flex items-center px-4 justify-between text-[10px] font-mono text-slate-500 shrink-0 hidden md:flex">
        <div className="flex items-center space-x-6 whitespace-nowrap overflow-hidden">
          <span className="text-blue-400 font-medium tracking-wide">Programada por Diego Narváez Meza (E-mail: diegoalejandro.narvaezmeza95@gmail.com)</span>
          <span>V1.4.2-PRO</span>
          <span className="hidden lg:inline">SINCRONIZANDO CON IDEAM...</span>
        </div>
        <div className="flex space-x-4">
          <span className="hidden xl:inline">LAT/LNG MONITOR</span>
          <span className="text-green-500">ENCRIPTACIÓN CONEXIÓN SEGURA</span>
        </div>
      </footer>
    </div>
  );
}

function FilterCheckbox({ label, icon, checked, onChange }: { label: string, icon: React.ReactNode, checked: boolean, onChange: () => void }) {
  return (
    <label className="flex items-center justify-between p-2 bg-slate-800/40 rounded border border-slate-700/50 cursor-pointer hover:bg-slate-800 transition-colors group">
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      <div className="flex items-center">
        <div className="mr-3 flex items-center justify-center w-4 h-4">{icon}</div>
        <span className="text-sm text-slate-200 group-hover:text-white transition-colors">{label}</span>
      </div>
      <div className={`w-8 h-4 rounded-full transition-colors relative shrink-0 ${checked ? 'bg-blue-600' : 'bg-slate-700'}`}>
        <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${checked ? 'left-4' : 'left-0.5'}`} />
      </div>
    </label>
  );
}
