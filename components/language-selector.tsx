"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"
import { useTranslation, type Language } from "../hooks/useTranslation"

const languages = [
  // Idiomas Principales
  { code: "es" as Language, name: "Español", flag: "🇪🇸", section: "Principales" },
  { code: "en" as Language, name: "English", flag: "🇬🇧", section: "Principales" },
  { code: "fr" as Language, name: "Français", flag: "🇫🇷", section: "Principales" },
  { code: "de" as Language, name: "Deutsch", flag: "🇩🇪", section: "Principales" },
  { code: "it" as Language, name: "Italiano", flag: "🇮🇹", section: "Principales" },
  { code: "pt" as Language, name: "Português", flag: "🇵🇹", section: "Principales" },

  // Europa del Norte
  { code: "nl" as Language, name: "Nederlands", flag: "🇳🇱", section: "Europa del Norte" },
  { code: "sv" as Language, name: "Svenska", flag: "🇸🇪", section: "Europa del Norte" },
  { code: "da" as Language, name: "Dansk", flag: "🇩🇰", section: "Europa del Norte" },
  { code: "fi" as Language, name: "Suomi", flag: "🇫🇮", section: "Europa del Norte" },
  { code: "no" as Language, name: "Norsk", flag: "🇳🇴", section: "Europa del Norte" },
  { code: "is" as Language, name: "Íslenska", flag: "🇮🇸", section: "Europa del Norte" },

  // Europa del Este
  { code: "pl" as Language, name: "Polski", flag: "🇵🇱", section: "Europa del Este" },
  { code: "cs" as Language, name: "Čeština", flag: "🇨🇿", section: "Europa del Este" },
  { code: "sk" as Language, name: "Slovenčina", flag: "🇸🇰", section: "Europa del Este" },
  { code: "hu" as Language, name: "Magyar", flag: "🇭🇺", section: "Europa del Este" },
  { code: "ro" as Language, name: "Română", flag: "🇷🇴", section: "Europa del Este" },
  { code: "bg" as Language, name: "Български", flag: "🇧🇬", section: "Europa del Este" },
  { code: "hr" as Language, name: "Hrvatski", flag: "🇭🇷", section: "Europa del Este" },
  { code: "sl" as Language, name: "Slovenščina", flag: "🇸🇮", section: "Europa del Este" },
  { code: "rs" as Language, name: "Српски", flag: "🇷🇸", section: "Europa del Este" },
  { code: "mk" as Language, name: "Македонски", flag: "🇲🇰", section: "Europa del Este" },

  // Estados Bálticos
  { code: "et" as Language, name: "Eesti", flag: "🇪🇪", section: "Estados Bálticos" },
  { code: "lv" as Language, name: "Latviešu", flag: "🇱🇻", section: "Estados Bálticos" },
  { code: "lt" as Language, name: "Lietuvių", flag: "🇱🇹", section: "Estados Bálticos" },

  // Otros Idiomas UE
  { code: "el" as Language, name: "Ελληνικά", flag: "🇬🇷", section: "Otros UE" },
  { code: "mt" as Language, name: "Malti", flag: "🇲🇹", section: "Otros UE" },
  { code: "ga" as Language, name: "Gaeilge", flag: "🇮🇪", section: "Otros UE" },

  // Idiomas Regionales
  { code: "cy" as Language, name: "Cymraeg", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", section: "Regionales" },
  { code: "eu" as Language, name: "Euskera", flag: "🏴󠁥󠁳󠁰󠁶󠁿", section: "Regionales" },
  { code: "ca" as Language, name: "Català", flag: "🏴󠁥󠁳󠁣󠁴󠁿", section: "Regionales" },
  { code: "gl" as Language, name: "Galego", flag: "🏴󠁥󠁳󠁧󠁡󠁿", section: "Regionales" },

  // Idiomas Adicionales
  { code: "ru" as Language, name: "Русский", flag: "🇷🇺", section: "Adicionales" },
  { code: "uk" as Language, name: "Українська", flag: "🇺🇦", section: "Adicionales" },
  { code: "tr" as Language, name: "Türkçe", flag: "🇹🇷", section: "Adicionales" },
  { code: "ar" as Language, name: "العربية", flag: "🇸🇦", section: "Adicionales" },
  { code: "zh" as Language, name: "中文", flag: "🇨🇳", section: "Adicionales" },
  { code: "ja" as Language, name: "日本語", flag: "🇯🇵", section: "Adicionales" },
]

// Agrupar idiomas por sección
const groupedLanguages = languages.reduce(
  (acc, lang) => {
    if (!acc[lang.section]) {
      acc[lang.section] = []
    }
    acc[lang.section].push(lang)
    return acc
  },
  {} as Record<string, typeof languages>,
)

export function LanguageSelector() {
  const { language, changeLanguage } = useTranslation()
  const currentLanguage = languages.find((lang) => lang.code === language)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent hover:bg-blue-50 border-blue-200">
          <Globe className="h-4 w-4 text-blue-600" />
          <span className="hidden sm:inline">
            {currentLanguage?.flag} {currentLanguage?.name}
          </span>
          <span className="sm:hidden">{currentLanguage?.flag}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 max-h-96 overflow-y-auto">
        <DropdownMenuLabel className="flex items-center gap-2 text-blue-700 font-semibold">
          <Globe className="h-4 w-4" />
          Seleccionar Idioma
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {Object.entries(groupedLanguages).map(([section, langs]) => (
          <div key={section}>
            <DropdownMenuLabel className="text-xs text-gray-500 font-medium px-2 py-1">{section}</DropdownMenuLabel>
            {langs.map((lang) => (
              <DropdownMenuItem
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`cursor-pointer flex items-center gap-3 px-3 py-2 ${
                  language === lang.code ? "bg-blue-50 text-blue-700 font-semibold" : "hover:bg-gray-50"
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="flex-1">{lang.name}</span>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-mono">
                  {lang.code.toUpperCase()}
                </span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator className="my-1" />
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
