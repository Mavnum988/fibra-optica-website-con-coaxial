"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import { useTranslation } from "../hooks/useTranslation"

export function TestimonialsSection() {
  const { t } = useTranslation()

  const testimonials = [
    {
      name: "Carlos Mendoza",
      age: 52,
      role: "Director Ejecutivo",
      company: "Mendoza & Asociados",
      image: "/images/carlos-mendoza.jpg",
      rating: 5,
      text: "El servicio de Arcane Tecnologías superó todas nuestras expectativas. La instalación de fibra óptica en nuestras oficinas fue impecable, sin interrupciones y con total profesionalismo. Excelente servicio.",
    },
    {
      name: "María Elena Vásquez",
      age: 45,
      role: "Propietaria",
      company: "Residencia Privada - La Moraleja",
      image: "/images/maria-elena-vasquez.webp",
      rating: 5,
      text: "Contraté sus servicios para la instalación completa de cámaras de seguridad y sistema de red en mi residencia. El equipo fue ordenado, puntual y el resultado final es excepcional. Recomiendo totalmente sus servicios.",
    },
    {
      name: "Dr. Ana Patricia Ruiz",
      age: 38,
      role: "Directora",
      company: "Clínica Dental Premium",
      image: "/images/ana-patricia.jpg",
      rating: 5,
      text: "Necesitábamos una solución integral para nuestra clínica: fibra óptica de alta velocidad, cámaras de seguridad y configuración de impresoras especializadas. El servicio fue excepcional, rápido y con garantía total.",
    },
    {
      name: "Fernando Castillo",
      age: 67,
      role: "Empresario Jubilado",
      company: "Residencia Privada - Pozuelo",
      image: "/images/fernando-castillo.jpg",
      rating: 5,
      text: "Tras varios problemas con mi línea de fibra, Arcane Tecnologías solucionó todo en una sola visita. Su diagnóstico fue preciso y profesional. Ahora tengo la velocidad que necesito para mi oficina en casa.",
    },
    {
      name: "Lucía Morales",
      age: 41,
      role: "Administradora",
      company: "Edificio Corporativo Premium",
      image: "/images/lucia-morales.jpg",
      rating: 5,
      text: "Gestionamos un edificio de oficinas de alto nivel y necesitábamos ampliar nuestra infraestructura de red. Arcane Tecnologías realizó todo el trabajo sin afectar las operaciones diarias. Profesionalismo absoluto.",
    },
    {
      name: "Roberto Jiménez",
      age: 29,
      role: "CEO Startup Tech",
      company: "InnovaTech Valencia",
      image: "/images/roberto-jimenez.jpg",
      rating: 5,
      text: "Como empresa tecnológica, necesitábamos la mejor conectividad. Arcane instaló nuestra fibra óptica empresarial y configuró toda nuestra red. Su expertise técnico es impresionante y el servicio post-venta excelente.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 hover:bg-amber-100 border-amber-200">
            Testimonios Exclusivos
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            La Confianza de Nuestros
            <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              {" "}
              Clientes VIP
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre por qué empresarios, profesionales y residencias de Valencia confían en nuestros servicios premium
            de tecnología.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:bg-white"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>

                <div className="mb-6">
                  <Quote className="h-8 w-8 text-amber-400 mb-3 opacity-60" />
                  <p className="text-gray-700 leading-relaxed text-sm">"{testimonial.text}"</p>
                </div>

                <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
                  <div className="relative flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white text-xs rounded-full w-7 h-7 flex items-center justify-center font-bold shadow-lg">
                      {testimonial.age}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm truncate">{testimonial.name}</h4>
                    <p className="text-sm text-amber-600 font-medium truncate">{testimonial.role}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold mb-4">Únete a Nuestros Clientes VIP</h3>
                <p className="text-slate-300 mb-6">
                  Más de 500 clientes premium en Valencia confían en nuestros servicios exclusivos. Experiencia
                  garantizada y resultados excepcionales.
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span>Disponible en Valencia</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <span>Servicio Premium</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold mb-2 text-amber-400">500+</div>
                  <div className="text-slate-300 text-sm">Clientes Premium</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2 text-green-400">100%</div>
                  <div className="text-slate-300 text-sm">Satisfacción</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2 text-blue-400">12/6</div>
                  <div className="text-slate-300 text-sm">Soporte</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
