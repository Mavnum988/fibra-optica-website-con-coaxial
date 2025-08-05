"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function ServicesVisualSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Tecnología de Vanguardia para Valencia</h3>
            <p className="text-lg text-gray-600 mb-8">
              Utilizamos los equipos más avanzados y técnicas de instalación más modernas para garantizar la máxima
              calidad en cada proyecto. Nuestro equipo de técnicos certificados cuenta con años de experiencia en
              instalaciones complejas.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-sm text-gray-600">Instalaciones</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">100%</div>
                  <div className="text-sm text-gray-600">Garantía</div>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl bg-white">
              <Image
                src="/images/technical-panel-work.png"
                alt="Técnico trabajando en panel de control profesional"
                width={600}
                height={450}
                className="w-full h-full"
                style={{
                  objectFit: "cover",
                  objectPosition: "center 30%",
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-xl shadow-lg">
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
