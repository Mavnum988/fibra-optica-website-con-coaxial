"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, Send, X, Bot } from "lucide-react"
import { sendChatTranscript } from "@/lib/email-service"

interface Message {
  id: string
  text: string
  sender: "user" | "bot" | "agent"
  timestamp: Date
  type?: "text" | "options" | "contact"
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [chatStage, setChatStage] = useState("greeting")
  const [userInfo, setUserInfo] = useState({ name: "", service: "", urgency: "" })
  const [chatEnded, setChatEnded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        addBotMessage(
          "¡Hola! 👋 Soy el asistente virtual de Arcane Tecnologías. Especialistas en fibra óptica y cable coaxial. ¿En qué puedo ayudarte hoy?",
          "options",
        )
      }, 1000)
    }
  }, [isOpen])

  const addBotMessage = (text: string, type: "text" | "options" | "contact" = "text") => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender: "bot",
      timestamp: new Date(),
      type,
    }
    setMessages((prev) => [...prev, message])
  }

  const addUserMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, message])
  }

  const simulateTyping = (callback: () => void, delay = 1500) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, delay)
  }

  const endChat = async () => {
    if (messages.length > 1 && !chatEnded) {
      setChatEnded(true)
      addBotMessage(
        "Gracias por contactar con Arcane Tecnologías. 📧 He enviado nuestra conversación al equipo y también por WhatsApp para darte el mejor seguimiento.",
      )

      // Crear resumen de la conversación para WhatsApp
      const conversationSummary = messages
        .filter((msg) => msg.sender === "user")
        .map((msg) => msg.text)
        .join(" | ")

      const chatNotification = `🤖 NUEVA CONVERSACIÓN DE CHAT

👤 Cliente: ${userInfo.name || "No proporcionado"}
🔧 Servicio: ${userInfo.service || "No especificado"}
⚡ Urgencia: ${userInfo.urgency || "Normal"}

💬 Resumen conversación:
${conversationSummary}

📅 Fecha: ${new Date().toLocaleString("es-ES")}
🌐 Origen: Chat web automático

⚡ Acción requerida: Contactar cliente para seguimiento`

      // Enviar por email
      try {
        await sendChatTranscript(messages, userInfo)
      } catch (error) {
        console.error("Error enviando transcript:", error)
      }

      // Enviar también por WhatsApp
      const chatWhatsAppUrl = `https://wa.me/34666217217?text=${encodeURIComponent(chatNotification)}`
      setTimeout(() => {
        window.open(chatWhatsAppUrl, "_blank")
      }, 2000)
    }
  }

  const handleQuickOption = (option: string) => {
    addUserMessage(option)

    simulateTyping(() => {
      switch (option) {
        case "Reparación de Fibra":
          setChatStage("service_fiber_repair")
          setUserInfo((prev) => ({ ...prev, service: "Reparación de Fibra Óptica" }))
          addBotMessage(
            "Entiendo que tienes problemas con tu conexión de fibra óptica. 🔧 ¿Qué tipo de problema experimentas?",
          )
          break
        case "Reparación de Cable Coaxial":
          setChatStage("service_coaxial_repair")
          setUserInfo((prev) => ({ ...prev, service: "Reparación de Cable Coaxial" }))
          addBotMessage(
            "Perfecto! Nos especializamos en reparación de cable coaxial. 📺 ¿Tienes problemas de señal, conectores o cableado?",
          )
          break
        case "Instalación de Cámaras":
          setChatStage("service_cameras")
          setUserInfo((prev) => ({ ...prev, service: "Instalación de Cámaras de Seguridad" }))
          addBotMessage("Excelente! 📹 Para la instalación de cámaras de seguridad necesito algunos datos:")
          setTimeout(() => addBotMessage("¿Es para uso residencial o empresarial?", "options"), 1000)
          break
        case "Mantenimiento Preventivo":
          setChatStage("service_maintenance")
          setUserInfo((prev) => ({ ...prev, service: "Mantenimiento Preventivo" }))
          addBotMessage(
            "¡Muy buena decisión! 🛠️ El mantenimiento preventivo evita problemas futuros. ¿Para qué tipo de instalación?",
            "options",
          )
          break
        case "Cotización":
          setChatStage("quote")
          setUserInfo((prev) => ({ ...prev, service: "Cotización Personalizada" }))
          addBotMessage("¡Excelente! 💰 Te ayudo con una cotización personalizada. ¿Cuál es tu nombre?")
          break
        case "Soporte Técnico":
          setChatStage("support")
          setUserInfo((prev) => ({ ...prev, service: "Soporte Técnico Urgente" }))
          addBotMessage("🛠️ Te conecto con nuestro equipo técnico especializado...")
          setTimeout(() => {
            addBotMessage("Un técnico se pondrá en contacto contigo en los próximos 5 minutos.", "contact")
          }, 2000)
          break
        case "Residencial":
          setUserInfo((prev) => ({ ...prev, urgency: "Residencial" }))
          addBotMessage("Perfecto para residencial! 🏠 ¿Cuántas cámaras aproximadamente necesitas?")
          break
        case "Empresarial":
          setUserInfo((prev) => ({ ...prev, urgency: "Empresarial" }))
          addBotMessage("Excelente para empresas! 🏢 ¿Cuántos puntos de cámaras necesitas aproximadamente?")
          break
        case "Fibra Óptica":
          setUserInfo((prev) => ({ ...prev, urgency: "Fibra Óptica" }))
          addBotMessage(
            "Perfecto! Somos especialistas en mantenimiento de fibra óptica. 🌐 ¿Necesitas revisión de conectores, limpieza o medición de potencia?",
          )
          break
        case "Cable Coaxial":
          setUserInfo((prev) => ({ ...prev, urgency: "Cable Coaxial" }))
          addBotMessage(
            "Excelente! Mantenimiento de cable coaxial es nuestra especialidad. 📺 ¿Necesitas revisión de conectores, amplificadores o medición de señal?",
          )
          break
      }
    })
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    addUserMessage(inputValue)
    const userMessage = inputValue.toLowerCase()

    // Capturar nombre si están en etapa de cotización
    if (chatStage === "quote" && !userInfo.name) {
      setUserInfo((prev) => ({ ...prev, name: inputValue }))
    }

    setInputValue("")

    simulateTyping(() => {
      if (userMessage.includes("precio") || userMessage.includes("costo")) {
        addBotMessage(
          "Los precios varían según el proyecto y tipo de cable. 💰 Te conecto con un especialista para una cotización exacta.",
          "contact",
        )
      } else if (userMessage.includes("urgente") || userMessage.includes("rápido")) {
        setUserInfo((prev) => ({ ...prev, urgency: "Urgente" }))
        addBotMessage(
          "Entiendo que es urgente! ⚡ Tenemos disponibilidad para servicios de emergencia 24/7. Te contacto inmediatamente.",
          "contact",
        )
      } else if (userMessage.includes("valencia")) {
        addBotMessage(
          "¡Perfecto! Somos especialistas en Valencia y alrededores. 📍 ¿En qué zona específica necesitas el servicio?",
        )
      } else if (userMessage.includes("fibra")) {
        addBotMessage(
          "Nos especializamos en reparación y mantenimiento de fibra óptica. 🔧 ¿Tienes algún problema específico con tu conexión?",
        )
      } else if (userMessage.includes("coaxial") || userMessage.includes("cable")) {
        addBotMessage(
          "Somos expertos en cable coaxial! 📺 Reparamos problemas de señal, conectores y cableado. ¿Qué problema tienes?",
        )
      } else if (userMessage.includes("cámara") || userMessage.includes("seguridad")) {
        addBotMessage("Instalamos sistemas de cámaras de seguridad profesionales. 📹 ¿Es para casa o empresa?")
      } else {
        addBotMessage("Gracias por tu mensaje. Un especialista revisará tu consulta y te responderá en breve. 👨‍💻")
        setTimeout(
          () => addBotMessage("¿Te gustaría que te llame ahora o prefieres agendar una cita?", "contact"),
          2000,
        )
      }
    })
  }

  const handleContactAction = (action: string) => {
    if (action === "whatsapp") {
      endChat()
      setTimeout(() => {
        window.open("https://wa.me/34666217217", "_blank")
      }, 1000)
    } else if (action === "schedule") {
      endChat()
      setTimeout(() => {
        document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
        setIsOpen(false)
      }, 1000)
    }
  }

  const handleCloseChat = () => {
    endChat()
    setTimeout(() => {
      setIsOpen(false)
    }, 2000)
  }

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-24 right-6 z-40">
          <Button
            onClick={() => setIsOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110"
            aria-label="Abrir chat en vivo"
          >
            <MessageCircle size={24} />
          </Button>
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[90vw] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-t-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Bot size={20} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <CardTitle className="text-lg">Asistente Arcane</CardTitle>
                  <p className="text-xs text-blue-100">En línea • Fibra y Coaxial</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleCloseChat} className="text-white hover:bg-white/20">
                <X size={20} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white rounded-l-2xl rounded-tr-2xl"
                      : "bg-gray-100 text-gray-900 rounded-r-2xl rounded-tl-2xl"
                  } p-3`}
                >
                  <p className="text-sm">{message.text}</p>

                  {message.type === "options" && message.sender === "bot" && !chatEnded && (
                    <div className="mt-3 space-y-2">
                      {chatStage === "greeting" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Reparación de Fibra")}
                          >
                            🌐 Reparación de Fibra
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Reparación de Cable Coaxial")}
                          >
                            📺 Reparación Cable Coaxial
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Instalación de Cámaras")}
                          >
                            📹 Instalación de Cámaras
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Mantenimiento Preventivo")}
                          >
                            🛠️ Mantenimiento Preventivo
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Cotización")}
                          >
                            💰 Cotización
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Soporte Técnico")}
                          >
                            🚨 Soporte Urgente
                          </Button>
                        </>
                      )}
                      {chatStage === "service_cameras" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Residencial")}
                          >
                            🏠 Residencial
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Empresarial")}
                          >
                            🏢 Empresarial
                          </Button>
                        </>
                      )}
                      {chatStage === "service_maintenance" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Fibra Óptica")}
                          >
                            🌐 Fibra Óptica
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-xs bg-transparent"
                            onClick={() => handleQuickOption("Cable Coaxial")}
                          >
                            📺 Cable Coaxial
                          </Button>
                        </>
                      )}
                    </div>
                  )}

                  {message.type === "contact" && message.sender === "bot" && !chatEnded && (
                    <div className="mt-3 space-y-2">
                      <Button
                        size="sm"
                        className="w-full text-xs bg-green-600 hover:bg-green-700"
                        onClick={() => handleContactAction("whatsapp")}
                      >
                        📱 WhatsApp Ahora
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full text-xs bg-transparent"
                        onClick={() => handleContactAction("schedule")}
                      >
                        📅 Agendar Cita
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-r-2xl rounded-tl-2xl p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>

          {!chatEnded && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} size="icon" className="bg-blue-600 hover:bg-blue-700">
                  <Send size={16} />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">🤖 IA + Humano • Fibra y Coaxial • 2-5 min</p>
            </div>
          )}
        </div>
      )}
    </>
  )
}
