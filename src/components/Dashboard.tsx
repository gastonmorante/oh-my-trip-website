import React, { useState } from 'react';
import type { Analytics, CalendarSync } from '../types';
import { Landmark, Users, ClipboardCheck, Percent, CalendarCheck, Lock, LogOut, ShieldAlert } from 'lucide-react';

interface DashboardProps {
  analytics: Analytics | null;
  calendarSync: CalendarSync | null;
  isAuthenticated: boolean;
  onLogin: () => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  analytics, 
  calendarSync, 
  isAuthenticated, 
  onLogin, 
  onLogout 
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Secure Admin credentials gate
    if (username.trim() === 'admin' && password === 'ohmytrip2026') {
      onLogin();
      setUsername('');
      setPassword('');
    } else {
      setError('Credenciales incorrectas. Solo personal autorizado.');
    }
  };

  return (
    <div className="w-full">
        
        {/* Section Header */}
        <div className="mb-12 text-center lg:text-left flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4">
          <div>
            <span className="font-mono text-2xs uppercase tracking-widest text-[#AC8A60] block mb-1">
              Supervisión y Operaciones
            </span>
            <h2 className="font-sans text-3xl font-bold tracking-tight text-[#0A2E2B] uppercase">
              Consola de Agentes
            </h2>
            <p className="font-body text-xs text-stone-500 max-w-md">
              Métricas operacionales y administración de reservas en tiempo real.
            </p>
          </div>
          
          {/* Logout button visible only when authenticated */}
          {isAuthenticated && (
            <button 
              onClick={onLogout}
              className="flex items-center gap-1.5 font-sans uppercase text-[10px] tracking-widest font-bold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-4 py-2 rounded-xl self-center lg:self-auto cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Cerrar Sesión
            </button>
          )}
        </div>

        {/* LOGIN GATE: Displayed when not authenticated */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto bg-[#FDFBF7] border border-[#C5A880]/30 rounded-2xl p-6 md:p-8 shadow-md flex flex-col items-center text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-[#AC8A60] mb-4">
              <Lock className="w-5 h-5" />
            </div>
            
            <h3 className="font-sans text-lg font-semibold text-[#0A2E2B] mb-2 uppercase tracking-wide">
              Acceso Restringido
            </h3>
            <p className="font-body text-xs text-stone-500 mb-6 leading-relaxed">
              Introduce tus credenciales de agente para ver las métricas de venta, calendario y base de datos de reservas.
            </p>

            {error && (
              <div className="w-full flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs mb-4 text-left">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="w-full space-y-4">
              <div className="text-left space-y-1.5">
                <label className="block font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold">
                  Usuario
                </label>
                <input 
                  type="text"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div className="text-left space-y-1.5">
                <label className="block font-sans text-[10px] tracking-wider text-[#2A2725]/85 uppercase font-bold">
                  Contraseña
                </label>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-11 border border-stone-300 rounded-xl px-4 font-body text-xs bg-white focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#0A2E2B] hover:bg-[#C5A880] text-[#FDFBF7] hover:text-[#0A2E2B] font-sans uppercase text-xs tracking-widest font-semibold py-3.5 rounded-xl border border-[#0A2E2B] hover:border-[#C5A880] transition-all duration-300 cursor-pointer mt-4"
              >
                Ingresar a Consola 🔒
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED PANEL: Displayed when authenticated */
          <div className="animate-fade-in space-y-12">
            {/* Analytics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1: Sales */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 p-6 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-[#AC8A60]">
                  <Landmark className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block font-sans text-[10px] tracking-widest text-stone-500 uppercase font-semibold">
                    Ventas Totales
                  </span>
                  <p className="font-mono text-lg font-semibold text-[#0A2E2B]">
                    ${analytics ? analytics.sales.toLocaleString() : "0"} USD
                  </p>
                  <span className="block font-sans text-[8px] tracking-wide text-stone-400">
                    Seguro vía Stripe 🔒
                  </span>
                </div>
              </div>

              {/* Card 2: Visitors */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 p-6 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-[#AC8A60]">
                  <Users className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block font-sans text-[10px] tracking-widest text-stone-500 uppercase font-semibold">
                    Tráfico
                  </span>
                  <p className="font-mono text-lg font-semibold text-[#0A2E2B]">
                    {analytics ? analytics.visitors.toLocaleString() : "0"}
                  </p>
                  <span className="block font-sans text-[8px] tracking-wide text-stone-400">
                    Visitas activas
                  </span>
                </div>
              </div>

              {/* Card 3: Bookings count */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 p-6 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-[#AC8A60]">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block font-sans text-[10px] tracking-widest text-stone-500 uppercase font-semibold">
                    Reservas
                  </span>
                  <p className="font-mono text-lg font-semibold text-[#0A2E2B]">
                    {analytics ? analytics.bookingsCount : "0"}
                  </p>
                  <span className="block font-sans text-[8px] tracking-wide text-stone-400">
                    Confirmadas
                  </span>
                </div>
              </div>

              {/* Card 4: Conversion Rate */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 p-6 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0A2E2B]/5 border border-[#C5A880]/20 flex items-center justify-center text-[#AC8A60]">
                  <Percent className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="block font-sans text-[10px] tracking-widest text-stone-500 uppercase font-semibold">
                    Conversión
                  </span>
                  <p className="font-mono text-lg font-semibold text-[#0A2E2B]">
                    {analytics ? analytics.conversionRate : "0"}%
                  </p>
                  <span className="block font-sans text-[8px] tracking-wide text-stone-400">
                    Tasa de éxito
                  </span>
                </div>
              </div>

            </div>

            {/* Detailed Grid: Table + Calendar Sync */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Calendar Sync Status Panel */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-wider text-[#0A2E2B] uppercase mb-4 flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 text-[#C5A880]" />
                    Sincronización de Calendarios
                  </h3>
                  
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center text-xs">
                      <span className="font-body text-[#2A2725] flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                        Google Calendar
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">
                        {calendarSync ? calendarSync.googleCalendar : "Cargando..."}
                      </span>
                    </li>
                    <li className="flex justify-between items-center text-xs">
                      <span className="font-body text-[#2A2725] flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
                        Outlook Calendar
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">
                        {calendarSync ? calendarSync.outlookCalendar : "Cargando..."}
                      </span>
                    </li>
                    <li className="flex justify-between items-center text-xs">
                      <span className="font-body text-[#2A2725] flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                        Exportador iCal (.ICS)
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">
                        {calendarSync ? calendarSync.iCal : "Cargando..."}
                      </span>
                    </li>
                  </ul>
                </div>
                
                <p className="font-body text-[10px] text-stone-400 mt-6 leading-relaxed border-t border-stone-100 pt-4">
                  Cada reserva confirmada genera dinámicamente un archivo iCal compatible con el estándar RFC 5545 para Google, Apple y Outlook.
                </p>
              </div>

              {/* Recent Bookings Table */}
              <div className="bg-[#FDFBF7] border border-stone-200/60 rounded-2xl p-6 shadow-sm lg:col-span-2 overflow-hidden flex flex-col">
                <h3 className="font-sans text-sm font-semibold tracking-wider text-[#0A2E2B] uppercase mb-4">
                  Últimas Reservas Procesadas
                </h3>
                
                <div className="overflow-x-auto flex-grow">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-stone-200 text-stone-500 uppercase font-sans tracking-wider text-[10px]">
                        <th className="py-3 px-2">ID</th>
                        <th className="py-3 px-2">Cliente</th>
                        <th className="py-3 px-2">Tour</th>
                        <th className="py-3 px-2">Fecha</th>
                        <th className="py-3 px-2">Monto</th>
                        <th className="py-3 px-2">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 font-body text-stone-600">
                      {analytics && analytics.recentBookings.length > 0 ? (
                        analytics.recentBookings.map(b => (
                          <tr key={b.id} className="hover:bg-stone-50/50">
                            <td className="py-3.5 px-2 font-mono font-medium text-[#0A2E2B]">{b.id}</td>
                            <td className="py-3.5 px-2 font-semibold text-[#2A2725]">{b.customerName}</td>
                            <td className="py-3.5 px-2">{b.tourName}</td>
                            <td className="py-3.5 px-2 font-mono text-[10px]">{b.date}</td>
                            <td className="py-3.5 px-2 font-mono font-bold text-[#0A2E2B]">${b.totalPaid} USD</td>
                            <td className="py-3.5 px-2">
                              <span className="font-sans text-[9px] tracking-wider uppercase font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                                Confirmada
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-stone-400 italic">
                            No hay reservas registradas aún.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        )}

    </div>
  );
};
