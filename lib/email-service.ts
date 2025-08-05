"use server"

interface ChatMessage {
  id: string
  text: string
  sender: "user" | "bot" | "agent"
  timestamp: Date
}

interface ServiceRequest {
  name: string
  phone: string
  email: string
  service: string
  date: string
  time: string
  message: string
}

export async function sendChatTranscript(messages: ChatMessage[], userInfo: any) {
  try {
    const transcript = messages
      .map((msg) => {
        const time = msg.timestamp.toLocaleString("es-ES")
        const sender = msg.sender === "user" ? "Cliente" : "Asistente"
        return `[${time}] ${sender}: ${msg.text}`
      })
      .join("\n")

    const emailData = {
      to: "arcanetecnologias@outlook.es",
      subject: "Nueva Conversación de Chat - Arcane Tecnologías",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2563eb, #4f46e5); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🤖 Nueva Conversación de Chat</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Arcane Tecnologías - Sistema Automático</p>
          </div>
          
          <div style="background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0;">
            <h2 style="color: #1e293b; margin-top: 0;">📋 Información del Cliente</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Servicio de interés:</td>
                <td style="padding: 8px 0; color: #1e293b;">${userInfo.service || "No especificado"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Urgencia:</td>
                <td style="padding: 8px 0; color: #1e293b;">${userInfo.urgency || "No especificado"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #475569;">Nombre:</td>
                <td style="padding: 8px 0; color: #1e293b;">${userInfo.name || "No proporcionado"}</td>
              </tr>
            </table>
          </div>

          <div style="background: white; padding: 20px; border: 1px solid #e2e8f0; border-top: none;">
            <h2 style="color: #1e293b; margin-top: 0;">💬 Transcripción Completa</h2>
            <div style="background: #f1f5f9; padding: 15px; border-radius: 6px; font-family: monospace; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #334155;">${transcript}</div>
          </div>

          <div style="background: #1e293b; color: white; padding: 15px; border-radius: 0 0 8px 8px; text-align: center;">
            <p style="margin: 0; font-size: 14px;">
              📅 ${new Date().toLocaleString("es-ES")} | 
              🌐 Generado automáticamente desde la web | 
              📱 Responder por WhatsApp: +34 666 217 217
            </p>
          </div>
        </div>
      `,
    }

    // OPCIÓN 1: SendGrid (Recomendado)
    if (process.env.SENDGRID_API_KEY) {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: emailData.to }] }],
          from: { email: "noreply@arcanetecnologias.com", name: "Arcane Tecnologías" },
          subject: emailData.subject,
          content: [{ type: "text/html", value: emailData.html }],
        }),
      })

      if (response.ok) {
        console.log("✅ Email enviado exitosamente via SendGrid")
        return { success: true, message: "Conversación enviada correctamente" }
      }
    }

    // OPCIÓN 2: Resend (Alternativa moderna)
    if (process.env.RESEND_API_KEY) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Arcane Tecnologías <noreply@arcanetecnologias.com>",
          to: [emailData.to],
          subject: emailData.subject,
          html: emailData.html,
        }),
      })

      if (response.ok) {
        console.log("✅ Email enviado exitosamente via Resend")
        return { success: true, message: "Conversación enviada correctamente" }
      }
    }

    // OPCIÓN 3: SMTP con Nodemailer (Para usar tu propio servidor de email)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // Esta opción requiere instalar nodemailer: npm install nodemailer
      const nodemailer = require("nodemailer")

      const transporter = nodemailer.createTransporter({
        host: "smtp.outlook.com", // Para Outlook
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      })

      await transporter.sendMail({
        from: `"Arcane Tecnologías" <${process.env.EMAIL_USER}>`,
        to: emailData.to,
        subject: emailData.subject,
        html: emailData.html,
      })

      console.log("✅ Email enviado exitosamente via SMTP")
      return { success: true, message: "Conversación enviada correctamente" }
    }

    // Fallback: Solo log (para desarrollo)
    console.log("📧 Enviando transcript a:", emailData.to)
    console.log("📋 Contenido:", emailData.html)
    return { success: true, message: "Conversación enviada correctamente" }
  } catch (error) {
    console.error("❌ Error enviando transcript:", error)
    return { success: false, message: "Error al enviar conversación" }
  }
}

export async function sendServiceRequest(request: ServiceRequest) {
  try {
    const emailData = {
      to: "arcanetecnologias@outlook.es",
      subject: `🔧 Nueva Solicitud de Servicio - ${request.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #059669, #10b981); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🔧 Nueva Solicitud de Servicio Premium</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Arcane Tecnologías - Sistema de Citas</p>
          </div>
          
          <div style="background: #f0fdf4; padding: 20px; border: 1px solid #bbf7d0;">
            <h2 style="color: #166534; margin-top: 0;">👤 Datos del Cliente</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #166534; width: 30%;">Nombre:</td>
                <td style="padding: 10px 0; color: #1e293b; font-size: 16px;">${request.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #166534;">Teléfono:</td>
                <td style="padding: 10px 0; color: #1e293b;">
                  <a href="tel:${request.phone}" style="color: #059669; text-decoration: none;">📞 ${request.phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #166534;">Email:</td>
                <td style="padding: 10px 0; color: #1e293b;">
                  <a href="mailto:${request.email}" style="color: #059669; text-decoration: none;">📧 ${request.email}</a>
                </td>
              </tr>
            </table>
          </div>

          <div style="background: white; padding: 20px; border: 1px solid #e2e8f0; border-top: none;">
            <h2 style="color: #1e293b; margin-top: 0;">🔧 Detalles del Servicio</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 30%;">Servicio:</td>
                <td style="padding: 10px 0; color: #1e293b; font-size: 16px;">
                  <span style="background: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-weight: 500;">
                    ${request.service}
                  </span>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569;">Fecha preferida:</td>
                <td style="padding: 10px 0; color: #1e293b;">
                  📅 ${
                    request.date
                      ? new Date(request.date).toLocaleDateString("es-ES", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })
                      : "No especificada"
                  }
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #475569;">Horario preferido:</td>
                <td style="padding: 10px 0; color: #1e293b;">
                  ⏰ ${request.time || "No especificado"}
                </td>
              </tr>
            </table>
          </div>

          ${
            request.message
              ? `
          <div style="background: #fefce8; padding: 20px; border: 1px solid #fde047; border-top: none;">
            <h2 style="color: #a16207; margin-top: 0;">💬 Mensaje Adicional</h2>
            <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #eab308;">
              <p style="margin: 0; color: #1e293b; line-height: 1.6;">${request.message}</p>
            </div>
          </div>
          `
              : ""
          }

          <div style="background: #1e293b; color: white; padding: 20px; border-radius: 0 0 8px 8px;">
            <h3 style="margin: 0 0 15px 0; color: #fbbf24;">⚡ Acciones Recomendadas</h3>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <a href="https://wa.me/34666217217?text=Hola%20${encodeURIComponent(request.name)},%20he%20recibido%20tu%20solicitud%20de%20${encodeURIComponent(request.service)}.%20¿Cuándo%20te%20viene%20mejor%20que%20te%20llame?" 
                 style="background: #059669; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px; font-weight: bold;">
                📱 Responder por WhatsApp
              </a>
              <a href="tel:${request.phone}" 
                 style="background: #dc2626; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px; font-weight: bold;">
                📞 Llamar Ahora
              </a>
              <a href="mailto:${request.email}?subject=Re:%20Solicitud%20de%20${encodeURIComponent(request.service)}&body=Hola%20${encodeURIComponent(request.name)},%0A%0AHe%20recibido%20tu%20solicitud%20de%20${encodeURIComponent(request.service)}.%0A%0ASaludos,%0AArcane%20Tecnologías" 
                 style="background: #7c3aed; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px; font-weight: bold;">
                📧 Responder por Email
              </a>
            </div>
            
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #374151; font-size: 14px; opacity: 0.9;">
              <p style="margin: 0;">
                📅 Solicitud recibida: ${new Date().toLocaleString("es-ES")} | 
                🌐 Desde: Formulario Web | 
                ⏱️ Responder en máximo 2 horas
              </p>
            </div>
          </div>
        </div>
      `,
    }

    // OPCIÓN 1: SendGrid (Recomendado)
    if (process.env.SENDGRID_API_KEY) {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: emailData.to }] }],
          from: { email: "noreply@arcanetecnologias.com", name: "Arcane Tecnologías" },
          subject: emailData.subject,
          content: [{ type: "text/html", value: emailData.html }],
        }),
      })

      if (response.ok) {
        console.log("✅ Solicitud enviada exitosamente via SendGrid")
        return { success: true, message: "Solicitud enviada correctamente" }
      }
    }

    // OPCIÓN 2: Resend (Alternativa moderna)
    if (process.env.RESEND_API_KEY) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Arcane Tecnologías <noreply@arcanetecnologias.com>",
          to: [emailData.to],
          subject: emailData.subject,
          html: emailData.html,
        }),
      })

      if (response.ok) {
        console.log("✅ Solicitud enviada exitosamente via Resend")
        return { success: true, message: "Solicitud enviada correctamente" }
      }
    }

    // OPCIÓN 3: SMTP con Nodemailer (Para usar tu propio servidor de email)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      // Esta opción requiere instalar nodemailer: npm install nodemailer
      const nodemailer = require("nodemailer")

      const transporter = nodemailer.createTransporter({
        host: "smtp.outlook.com", // Para Outlook
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      })

      await transporter.sendMail({
        from: `"Arcane Tecnologías" <${process.env.EMAIL_USER}>`,
        to: emailData.to,
        subject: emailData.subject,
        html: emailData.html,
      })

      console.log("✅ Solicitud enviada exitosamente via SMTP")
      return { success: true, message: "Solicitud enviada correctamente" }
    }

    // Fallback: Solo log (para desarrollo)
    console.log("📧 Enviando solicitud a:", emailData.to)
    console.log("📋 Asunto:", emailData.subject)
    console.log("👤 Cliente:", request.name)
    console.log("🔧 Servicio:", request.service)
    console.log("📅 Fecha:", request.date)
    console.log("⏰ Hora:", request.time)
    console.log("💬 Mensaje:", request.message)

    return { success: true, message: "Solicitud enviada correctamente" }
  } catch (error) {
    console.error("❌ Error enviando solicitud:", error)
    return { success: false, message: "Error al enviar solicitud" }
  }
}
