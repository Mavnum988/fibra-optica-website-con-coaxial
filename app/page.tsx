"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  Clock,
  Wifi,
  Camera,
  Printer,
  Network,
  Settings,
  Wrench,
  MessageCircle,
  Calendar,
  CheckCircle,
  Menu,
  X,
  MapPin,
  Shield,
  Award,
  Users,
  Cable,
  Radio,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { TestimonialsSection } from "@/components/testimonials"
import { LanguageSelector } from "@/components/language-selector"
import { useTranslation } from "@/hooks/useTranslation"
import { ServicesVisualSection } from "@/components/services-visual"
import { LiveCounter } from "@/components/live-counter"
import { sendServiceRequest } from "@/lib/email-service"

export default function FibraOpticaWebsite() {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    service: "",
    date: "",
    time: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const services = [
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "Reparación de Fibra Óptica",
      description: "Diagnóstico y reparación profesional de problemas en líneas de fibra óptica existentes.",
    },
    {
      icon: <Cable className="h-8 w-8" />,
      title: "Reparación de Cable Coaxial",
      description: "Diagnóstico y reparación profesional de problemas en líneas de cable coaxial para TV y internet.",
    },
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "Mantenimiento de Fibra",
      description: "Mantenimiento preventivo y correctivo de instalaciones de fibra óptica.",
    },
    {
      icon: <Radio className="h-8 w-8" />,
      title: "Mantenimiento de Cable Coaxial",
      description: "Mantenimiento preventivo y correctivo de instalaciones de cable coaxial.",
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Instalación de Cámaras",
      description: "Sistemas de videovigilancia profesional para seguridad residencial y comercial.",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Equipos de Video",
      description: "Instalación y configuración de equipos de video, decodificadores y sistemas multimedia.",
    },
    {
      icon: <Printer className="h-8 w-8" />,
      title: "Configuración de Impresoras",
      description: "Instalación y configuración de impresoras en red para oficinas y hogares.",
    },
    {
      icon: <Network className="h-8 w-8" />,
      title: "Puntos de Red",
      description: "Instalación de puntos de red ethernet y configuración de redes locales.",
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: "" })

    try {
      // Validar campos requeridos
      if (!formData.name || !formData.phone || !formData.email || !formData.service) {
        throw new Error("Por favor completa todos los campos obligatorios")
      }

      console.log("📧 Iniciando envío de solicitud...")
      console.log("📋 Datos del formulario:", formData)

      // Enviar solicitud por email
      const emailResult = await sendServiceRequest(formData)
      console.log("📧 Resultado del email:", emailResult)

      if (!emailResult.success) {
        throw new Error(emailResult.message)
      }

      // Enviar por WhatsApp también
      const whatsappMessage = `¡Hola! Solicito información sobre sus servicios:
      
👤 Nombre: ${formData.name}
📞 Teléfono: ${formData.phone}
📧 Email: ${formData.email}
🔧 Servicio: ${formData.service}
📅 Fecha preferida: ${formData.date || "Por definir"}
⏰ Horario: ${formData.time || "Por definir"}
💬 Mensaje: ${formData.message || "Sin mensaje adicional"}`

      const whatsappUrl = `https://wa.me/34666217217?text=${encodeURIComponent(whatsappMessage)}`

      // Limpiar formulario
      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
        service: "",
        date: "",
        time: "",
      })

      setSubmitStatus({
        type: "success",
        message: "¡Solicitud enviada correctamente! Te contactaremos pronto por WhatsApp.",
      })

      // Abrir WhatsApp automáticamente después de un breve delay
      setTimeout(() => {
        window.open(whatsappUrl, "_blank")
      }, 1500)

      // También enviar notificación al WhatsApp empresarial
      const businessNotification = `🔔 NUEVA CITA AGENDADA

👤 Cliente: ${formData.name}
📞 Teléfono: ${formData.phone}
📧 Email: ${formData.email}
🔧 Servicio: ${formData.service}
📅 Fecha: ${formData.date || "Por definir"}
⏰ Horario: ${formData.time || "Por definir"}
💬 Mensaje: ${formData.message || "Sin mensaje adicional"}

⚡ Acción requerida: Contactar cliente para confirmar cita`

      const businessWhatsAppUrl = `https://wa.me/34666217217?text=${encodeURIComponent(businessNotification)}`

      // Enviar notificación al negocio también
      setTimeout(() => {
        window.open(businessWhatsAppUrl, "_blank")
      }, 3000)
    } catch (error) {
      console.error("❌ Error enviando solicitud:", error)
      setSubmitStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Error al enviar la solicitud. Por favor, inténtalo de nuevo.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Limpiar mensaje de estado cuando el usuario empiece a escribir
    if (submitStatus.type) {
      setSubmitStatus({ type: null, message: "" })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl shadow-lg">
                <Image
                  src="/images/arcane-mini-logo.png"
                  alt="Arcane Tecnologías"
                  width={28}
                  height={28}
                  className="text-white"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">{t("header.title")}</h1>
                <p className="text-sm text-gray-600 font-medium">{t("header.subtitle")}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t("nav.home")}
              </Link>
              <Link href="#servicios" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t("nav.services")}
              </Link>
              <Link href="#galeria" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t("nav.gallery")}
              </Link>
              <Link href="#contacto" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t("nav.contact")}
              </Link>
              <LanguageSelector />
              <Button
                className="bg-green-600 hover:bg-green-700 shadow-lg"
                onClick={() => window.open("https://wa.me/34666217217", "_blank")}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <LanguageSelector />
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4 bg-white/95 backdrop-blur-md">
              <div className="flex flex-col space-y-4">
                <Link href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t("nav.home")}
                </Link>
                <Link href="#servicios" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t("nav.services")}
                </Link>
                <Link href="#galeria" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t("nav.gallery")}
                </Link>
                <Link href="#contacto" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t("nav.contact")}
                </Link>
                <Button
                  className="bg-green-600 hover:bg-green-700 w-fit shadow-lg"
                  onClick={() => window.open("https://wa.me/34666217217", "_blank")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="inicio"
        className="bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100 py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 hover:bg-amber-100 border-amber-200 shadow-sm">
                {t("hero.badge")}
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">{t("hero.title")}</h1>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">{t("hero.description")}</p>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-8 border border-blue-100 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{t("hero.location")}</p>
                    <p className="text-sm text-gray-600">Fibra óptica y cable coaxial - Reparaciones especializadas</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 shadow-lg"
                  onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  {t("hero.cta1")}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50 bg-white/80 backdrop-blur-sm shadow-lg"
                  onClick={() => window.open("https://wa.me/34666217217", "_blank")}
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  {t("hero.cta2")}
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-yellow-600/20 rounded-2xl transform rotate-3 opacity-30"></div>
              <div className="bg-gradient-to-br from-slate-900 to-black rounded-2xl shadow-2xl relative z-10 p-8 flex items-center justify-center min-h-[500px]">
                <Image
                  src="/images/arcane-logo-hero.png"
                  alt="Arcane Tecnologías - Logo Oficial"
                  width={500}
                  height={400}
                  className="object-contain max-w-full max-h-full"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 border border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">+500 Clientes</p>
                    <p className="text-gray-600">Satisfechos en Valencia</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg z-20">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-900">Certificados</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-amber-600" />
                  <span className="text-sm font-semibold text-gray-900">Premium</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Counter Section */}
      <LiveCounter />

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">{t("services.badge")}</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">{t("services.title")}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("services.description")}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-md group">
                <CardHeader>
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-blue-600 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-center text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Servicios Especializados en Valencia</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-left">
                <h4 className="font-semibold mb-2 flex items-center">
                  <Wifi className="h-5 w-5 mr-2 text-blue-400" />
                  Fibra Óptica Premium
                </h4>
                <p className="text-slate-300 text-sm">
                  Reparación y mantenimiento de líneas de fibra óptica en chalets y comunidades
                </p>
              </div>
              <div className="text-left">
                <h4 className="font-semibold mb-2 flex items-center">
                  <Cable className="h-5 w-5 mr-2 text-orange-400" />
                  Cable Coaxial
                </h4>
                <p className="text-slate-300 text-sm">Reparación y mantenimiento de cable coaxial para TV e internet</p>
              </div>
              <div className="text-left">
                <h4 className="font-semibold mb-2 flex items-center">
                  <Settings className="h-5 w-5 mr-2 text-green-400" />
                  Reparaciones Especializadas
                </h4>
                <p className="text-slate-300 text-sm">Solución de problemas complejos en instalaciones residenciales</p>
              </div>
              <div className="text-left">
                <h4 className="font-semibold mb-2 flex items-center">
                  <Users className="h-5 w-5 mr-2 text-purple-400" />
                  Soporte Exclusivo
                </h4>
                <p className="text-slate-300 text-sm">Atención técnica personalizada para clientes VIP</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Visual Section */}
      <ServicesVisualSection />

      {/* Gallery Section */}
      <section id="galeria" className="py-20 bg-gradient-to-br from-gray-50 to-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">{t("nav.gallery")}</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Proyectos en Valencia</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Reparaciones y mantenimientos profesionales de fibra óptica y cable coaxial realizados por nuestros
              técnicos especializados en Valencia con los más altos estándares de calidad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Reparación de Fibra",
                type: "Mantenimiento Residencial",
                image: "/images/fiber-cables-installation.png",
                objectPosition: "center center",
              },
              {
                title: "Reparación Cable Coaxial",
                type: "Mantenimiento TV/Internet",
                image: "/images/network-cables.jpg",
                objectPosition: "center center",
              },
              {
                title: "Soporte Técnico",
                type: "Atención Especializada",
                image: "/images/technician-phone-call.jpg",
                objectPosition: "center 60%",
              },
              {
                title: "Equipos de Medición",
                type: "Diagnóstico Profesional",
                image: "/images/happy-technician-equipment.jpg",
                objectPosition: "center 65%",
              },
              {
                title: "Panel Técnico",
                type: "Configuración Avanzada",
                image: "/images/technical-panel-work.png",
                objectPosition: "center center",
              },
              {
                title: "Trabajo de Campo",
                type: "Reparación Exterior",
                image: "/images/field-technician-measurement.jpg",
                objectPosition: "center 70%",
              },
            ].map((project, index) => (
              <div key={index} className="relative group overflow-hidden rounded-xl shadow-lg bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    style={{
                      objectPosition: project.objectPosition,
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="font-semibold text-lg">{project.title}</h4>
                    <p className="text-sm text-gray-200">{project.type}</p>
                    <div className="flex items-center mt-2 space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-xs">Valencia</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact & Booking Section */}
      <section id="contacto" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">Contacto y Citas</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Agenda tu Servicio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Selecciona el servicio que necesitas (fibra óptica o cable coaxial), elige fecha y horario disponible, y
              nos pondremos en contacto contigo inmediatamente por WhatsApp.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Solicitar Servicio Premium</CardTitle>
                <CardDescription>Completa el formulario y te contactaremos por WhatsApp</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nombre Completo *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                        className="bg-white/80"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Teléfono *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                        className="bg-white/80"
                        placeholder="+34 666 123 456"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                      className="bg-white/80"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="service">Servicio Requerido *</Label>
                    <Select onValueChange={(value) => handleInputChange("service", value)} value={formData.service}>
                      <SelectTrigger className="bg-white/80">
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fibra-reparacion">Reparación de Fibra Óptica</SelectItem>
                        <SelectItem value="fibra-mantenimiento">Mantenimiento de Fibra Óptica</SelectItem>
                        <SelectItem value="coaxial-reparacion">Reparación de Cable Coaxial</SelectItem>
                        <SelectItem value="coaxial-mantenimiento">Mantenimiento de Cable Coaxial</SelectItem>
                        <SelectItem value="camaras">Instalación de Cámaras</SelectItem>
                        <SelectItem value="equipos-video">Equipos de Video</SelectItem>
                        <SelectItem value="impresoras">Configuración de Impresoras</SelectItem>
                        <SelectItem value="puntos-red">Puntos de Red</SelectItem>
                        <SelectItem value="ampliacion">Ampliación de Línea</SelectItem>
                        <SelectItem value="reubicacion">Reubicación de Equipos</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Fecha Preferida</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange("date", e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="bg-white/80"
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Horario Preferido</Label>
                      <Input
                        id="time"
                        value={formData.time}
                        onChange={(e) => handleInputChange("time", e.target.value)}
                        placeholder="Ej: 12:00 - 13:30"
                        className="bg-white/80"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Mensaje Adicional</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe tu necesidad o cualquier detalle importante..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      rows={4}
                      className="bg-white/80"
                    />
                  </div>

                  {/* Mensaje de estado */}
                  {submitStatus.type && (
                    <div
                      className={`p-4 rounded-lg ${
                        submitStatus.type === "success"
                          ? "bg-green-50 border border-green-200 text-green-800"
                          : "bg-red-50 border border-red-200 text-red-800"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {submitStatus.type === "success" ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <X className="h-5 w-5" />
                        )}
                        <p className="font-medium">{submitStatus.message}</p>
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-lg py-6 shadow-lg"
                    disabled={isSubmitting}
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    * Campos obligatorios. Tu información será enviada por email y WhatsApp.
                  </p>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              {/* Información de horarios disponibles */}
              <Card className="shadow-xl border-0 bg-blue-50">
                <CardContent className="p-6">
                  <div className="text-center">
                    <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-gray-900 mb-2">Horarios Disponibles</h3>
                    <p className="text-gray-600 mb-4">Lun - Sáb: 12:00 PM - 6:00 PM</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-white p-2 rounded">12:00 - 13:30</div>
                      <div className="bg-white p-2 rounded">13:30 - 15:00</div>
                      <div className="bg-white p-2 rounded">15:00 - 16:30</div>
                      <div className="bg-white p-2 rounded">16:30 - 18:00</div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">💡 Selecciona tu horario preferido en el formulario</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Información de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div
                      className="cursor-pointer hover:text-green-600 transition-colors"
                      onClick={() => window.open("https://wa.me/34666217217", "_blank")}
                    >
                      <p className="font-semibold text-gray-900">{t("contact.whatsapp")}</p>
                      <p className="text-gray-600">+34 666 217 217</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Mail className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t("contact.email")}</p>
                      <p className="text-gray-600">arcanetecnologias@outlook.es</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                      <Clock className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t("contact.schedule")}</p>
                      <p className="text-gray-600">{t("contact.hours")}</p>
                      <p className="text-gray-600 text-sm">{t("contact.exclusive")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-0 bg-gradient-to-br from-orange-50 to-amber-50">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Cable className="h-8 w-8 text-orange-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Especialistas en Cable Coaxial</h3>
                    <p className="text-gray-600 text-sm">
                      Ahora también reparamos y mantenemos instalaciones de cable coaxial para TV e internet
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
