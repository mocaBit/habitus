// DEPRECATED: This file is kept for backward compatibility
// Use the new HabitusLogo component from './habitus-logo.tsx' instead

import React from 'react';
import { HabitusLogo } from './habitus-logo';

// Logo 32x32 - DEPRECATED
const HabitusLogo32 = ({ className = "" }) => (
  <svg 
    width="32" 
    height="32" 
    viewBox="0 0 32 32" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="glassGradient32" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#6366f1', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="techAccent32" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#06b6d4', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="accentGradient32" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#f59e0b', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#ef4444', stopOpacity:1}} />
      </linearGradient>
    </defs>

    {/* Fondo glassmorphism */}
    <rect x="4" y="4" width="24" height="24" 
          fill="url(#glassGradient32)" 
          opacity="0.15" 
          rx="6"/>
    
    {/* Border principal */}
    <rect x="4" y="4" width="24" height="24" 
          fill="none" 
          stroke="url(#glassGradient32)" 
          strokeWidth="1.5" 
          rx="6" 
          opacity="0.8"/>
    
    {/* Puntos de gestión */}
    <circle cx="10" cy="10" r="2" fill="url(#techAccent32)" opacity="0.8"/>
    <circle cx="22" cy="10" r="2" fill="url(#techAccent32)" opacity="0.8"/>
    <circle cx="10" cy="22" r="2" fill="url(#techAccent32)" opacity="0.8"/>
    <circle cx="22" cy="22" r="2" fill="url(#techAccent32)" opacity="0.8"/>
    
    {/* Centro principal */}
    <circle cx="16" cy="16" r="3" fill="url(#accentGradient32)" opacity="0.9"/>
    <circle cx="16" cy="16" r="1.5" fill="white" opacity="0.9"/>
    
    {/* Líneas de conexión */}
    <path d="M10 10 L22 22 M22 10 L10 22" 
          stroke="url(#glassGradient32)" 
          strokeWidth="0.8" 
          opacity="0.4"
          strokeLinecap="round"/>
    
    {/* Efecto de brillo */}
    <rect x="4" y="4" width="24" height="6" 
          fill="white" 
          opacity="0.25" 
          rx="6"/>
    
    {/* Reflejo lateral */}
    <rect x="4" y="4" width="3" height="24" 
          fill="white" 
          opacity="0.15" 
          rx="6"/>
  </svg>
);

// Logo 24x24
const HabitusLogo24 = ({ className = "" }) => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="glassGradient24" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#6366f1', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="techAccent24" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#06b6d4', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="accentGradient24" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#f59e0b', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#ef4444', stopOpacity:1}} />
      </linearGradient>
    </defs>

    {/* Fondo glassmorphism */}
    <rect x="3" y="3" width="18" height="18" 
          fill="url(#glassGradient24)" 
          opacity="0.15" 
          rx="4"/>
    
    {/* Border principal */}
    <rect x="3" y="3" width="18" height="18" 
          fill="none" 
          stroke="url(#glassGradient24)" 
          strokeWidth="1.2" 
          rx="4" 
          opacity="0.8"/>
    
    {/* Puntos de gestión */}
    <circle cx="7.5" cy="7.5" r="1.5" fill="url(#techAccent24)" opacity="0.8"/>
    <circle cx="16.5" cy="7.5" r="1.5" fill="url(#techAccent24)" opacity="0.8"/>
    <circle cx="7.5" cy="16.5" r="1.5" fill="url(#techAccent24)" opacity="0.8"/>
    <circle cx="16.5" cy="16.5" r="1.5" fill="url(#techAccent24)" opacity="0.8"/>
    
    {/* Centro principal */}
    <circle cx="12" cy="12" r="2.2" fill="url(#accentGradient24)" opacity="0.9"/>
    <circle cx="12" cy="12" r="1.1" fill="white" opacity="0.9"/>
    
    {/* Líneas de conexión */}
    <path d="M7.5 7.5 L16.5 16.5 M16.5 7.5 L7.5 16.5" 
          stroke="url(#glassGradient24)" 
          strokeWidth="0.6" 
          opacity="0.4"
          strokeLinecap="round"/>
    
    {/* Efecto de brillo */}
    <rect x="3" y="3" width="18" height="4" 
          fill="white" 
          opacity="0.25" 
          rx="4"/>
    
    {/* Reflejo lateral */}
    <rect x="3" y="3" width="2.5" height="18" 
          fill="white" 
          opacity="0.15" 
          rx="4"/>
  </svg>
);

// Logo 16x16
const HabitusLogo16 = ({ className = "" }) => (
  <svg 
    width="16" 
    height="16" 
    viewBox="0 0 16 16" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="glassGradient16" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#6366f1', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="techAccent16" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#06b6d4', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#3b82f6', stopOpacity:1}} />
      </linearGradient>
      
      <linearGradient id="accentGradient16" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor:'#f59e0b', stopOpacity:1}} />
        <stop offset="100%" style={{stopColor:'#ef4444', stopOpacity:1}} />
      </linearGradient>
    </defs>

    {/* Fondo glassmorphism */}
    <rect x="2" y="2" width="12" height="12" 
          fill="url(#glassGradient16)" 
          opacity="0.15" 
          rx="3"/>
    
    {/* Border principal */}
    <rect x="2" y="2" width="12" height="12" 
          fill="none" 
          stroke="url(#glassGradient16)" 
          strokeWidth="1" 
          rx="3" 
          opacity="0.8"/>
    
    {/* Puntos de gestión */}
    <circle cx="5" cy="5" r="1" fill="url(#techAccent16)" opacity="0.8"/>
    <circle cx="11" cy="5" r="1" fill="url(#techAccent16)" opacity="0.8"/>
    <circle cx="5" cy="11" r="1" fill="url(#techAccent16)" opacity="0.8"/>
    <circle cx="11" cy="11" r="1" fill="url(#techAccent16)" opacity="0.8"/>
    
    {/* Centro principal */}
    <circle cx="8" cy="8" r="1.5" fill="url(#accentGradient16)" opacity="0.9"/>
    <circle cx="8" cy="8" r="0.7" fill="white" opacity="0.9"/>
    
    {/* Líneas de conexión */}
    <path d="M5 5 L11 11 M11 5 L5 11" 
          stroke="url(#glassGradient16)" 
          strokeWidth="0.4" 
          opacity="0.4"
          strokeLinecap="round"/>
    
    {/* Efecto de brillo */}
    <rect x="2" y="2" width="12" height="3" 
          fill="white" 
          opacity="0.25" 
          rx="3"/>
    
    {/* Reflejo lateral */}
    <rect x="2" y="2" width="2" height="12" 
          fill="white" 
          opacity="0.15" 
          rx="3"/>
  </svg>
);

// Componente unificado que acepta size como prop
const HabitusLogo = ({ size = 32, className = "" }) => {
  switch (size) {
    case 16:
      return <HabitusLogo16 className={className} />;
    case 24:
      return <HabitusLogo24 className={className} />;
    case 32:
    default:
      return <HabitusLogo32 className={className} />;
  }
};

// Demo Component para mostrar todos los tamaños
const LogoDemo = () => {
  return (
    <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Habitus Glass Logos - React Components
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Logotipos modernos con efecto glassmorphism
        </p>

        {/* Ejemplos de uso */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* 32x32 */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">32x32 pixels</h3>
            <div className="flex justify-center mb-4">
              <HabitusLogo32 className="drop-shadow-lg" />
            </div>
            <p className="text-sm text-gray-500 mb-3">Ideal para headers y navegación principal</p>
            <code className="text-xs bg-gray-100 p-2 rounded block">
              {`<HabitusLogo32 />`}
            </code>
          </div>

          {/* 24x24 */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">24x24 pixels</h3>
            <div className="flex justify-center mb-4">
              <HabitusLogo24 className="drop-shadow-lg" />
            </div>
            <p className="text-sm text-gray-500 mb-3">Perfecto para botones y menús</p>
            <code className="text-xs bg-gray-100 p-2 rounded block">
              {`<HabitusLogo24 />`}
            </code>
          </div>

          {/* 16x16 */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">16x16 pixels</h3>
            <div className="flex justify-center mb-4">
              <HabitusLogo16 className="drop-shadow-lg" />
            </div>
            <p className="text-sm text-gray-500 mb-3">Favicons y espacios pequeños</p>
            <code className="text-xs bg-gray-100 p-2 rounded block">
              {`<HabitusLogo16 />`}
            </code>
          </div>
        </div>

        {/* Componente unificado */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Componente Unificado</h3>
          <p className="text-gray-600 mb-4">
            También puedes usar el componente unificado que acepta el tamaño como prop:
          </p>
          
          <div className="flex items-center justify-center space-x-8 mb-6">
            <div className="text-center">
              <HabitusLogo size={16} />
              <p className="text-xs text-gray-500 mt-2">size={16}</p>
            </div>
            <div className="text-center">
              <HabitusLogo size={24} />
              <p className="text-xs text-gray-500 mt-2">size={24}</p>
            </div>
            <div className="text-center">
              <HabitusLogo size={32} />
              <p className="text-xs text-gray-500 mt-2">size={32}</p>
            </div>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <code className="text-sm">
              {`<HabitusLogo size={32} className="drop-shadow-lg" />
<HabitusLogo size={24} />
<HabitusLogo size={16} />`}
            </code>
          </div>
        </div>

        {/* Ejemplos con diferentes fondos */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Ejemplos en Diferentes Fondos</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Fondo claro */}
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <HabitusLogo size={24} />
              <p className="text-xs text-gray-500 mt-2">Fondo claro</p>
            </div>

            {/* Fondo oscuro */}
            <div className="bg-gray-800 p-4 rounded-lg text-center">
              <HabitusLogo size={24} />
              <p className="text-xs text-white mt-2">Fondo oscuro</p>
            </div>

            {/* Fondo azul */}
            <div className="bg-blue-500 p-4 rounded-lg text-center">
              <HabitusLogo size={24} />
              <p className="text-xs text-white mt-2">Fondo azul</p>
            </div>

            {/* Fondo gradiente */}
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-4 rounded-lg text-center">
              <HabitusLogo size={24} />
              <p className="text-xs text-white mt-2">Gradiente</p>
            </div>
          </div>
        </div>

        {/* Instrucciones de uso */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">📋 Instrucciones de Uso</h3>
          <ul className="text-blue-700 space-y-2 text-sm">
            <li>• Copia los componentes y péga los en tu proyecto React</li>
            <li>• Usa <code className="bg-blue-100 px-1 rounded">className</code> para aplicar estilos de Tailwind CSS</li>
            <li>• El componente unificado <code className="bg-blue-100 px-1 rounded">HabitusLogo</code> acepta size: 16, 24 o 32</li>
            <li>• Todos tienen fondo transparente y se adaptan a cualquier tema</li>
            <li>• Los gradientes son únicos por tamaño para evitar conflictos</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LogoDemo;

// Export the new unified component for easy migration
export { HabitusLogo };