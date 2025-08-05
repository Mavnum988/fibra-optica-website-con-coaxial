"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, CheckCircle, Clock } from "lucide-react"

export function LiveCounter() {
  const [stats, setStats] = useState({
    projectsCompleted: 487,
    activeClients: 156,
    ongoingProjects: 23,
    responseTime: 4.2,
  })

  // Simular actualizaciones en tiempo real
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        projectsCompleted: prev.projectsCompleted + Math.floor(Math.random() * 2),
        activeClients: prev.activeClients + Math.floor(Math.random() * 3) - 1,
        ongoingProjects: Math.max(15, prev.ongoingProjects + Math.floor(Math.random() * 3) - 1),
        responseTime: Math.max(2, Math.min(8, prev.responseTime + (Math.random() - 0.5) * 0.5)),
      }))
    }, 15000) // Actualizar cada 15 segundos

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-12 bg-gradient-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30 border-white/30">
            📊 Estadísticas en Tiempo Real
          </Badge>
          <h3 className="text-2xl font-bold mb-2">Confianza Respaldada por Resultados</h3>
          <p className="text-blue-100">Datos actualizados automáticamente</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
              <div className="text-3xl font-bold mb-1 text-white">{stats.projectsCompleted.toLocaleString()}</div>
              <div className="text-sm text-blue-100">Proyectos Completados</div>
              <div className="flex items-center justify-center mt-2 text-xs text-green-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2 esta semana
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <Users className="h-8 w-8 text-amber-400" />
              </div>
              <div className="text-3xl font-bold mb-1 text-white">{stats.activeClients}</div>
              <div className="text-sm text-blue-100">Clientes Activos</div>
              <div className="flex items-center justify-center mt-2 text-xs text-amber-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                Valencia Premium
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              <div className="text-3xl font-bold mb-1 text-white">{stats.ongoingProjects}</div>
              <div className="text-sm text-blue-100">Proyectos en Curso</div>
              <div className="flex items-center justify-center mt-2 text-xs text-orange-400">
                <Clock className="h-3 w-3 mr-1" />
                En progreso
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-all">
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center mb-3">
                <Clock className="h-8 w-8 text-blue-400" />
              </div>
              <div className="text-3xl font-bold mb-1 text-white">{stats.responseTime.toFixed(1)}min</div>
              <div className="text-sm text-blue-100">Tiempo de Respuesta</div>
              <div className="flex items-center justify-center mt-2 text-xs text-blue-400">
                <CheckCircle className="h-3 w-3 mr-1" />
                Promedio hoy
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-blue-100 text-sm">
            🔄 Actualizado automáticamente • 📍 Datos de Valencia • ⭐ Servicio Premium
          </p>
        </div>
      </div>
    </section>
  )
}
