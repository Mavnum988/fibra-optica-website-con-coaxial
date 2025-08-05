# Guía de Despliegue en Vercel

## 🚀 Pasos para Desplegar

### 1. Preparación del Repositorio
\`\`\`bash
# Asegúrate de que no hay archivos PHP
find . -name "*.php" -type f -delete

# Verifica que el proyecto esté limpio
git status
git add .
git commit -m "Preparado para despliegue en Vercel"
git push origin main
\`\`\`

### 2. Configuración en Vercel

1. **Conecta tu repositorio** en [vercel.com](https://vercel.com)
2. **Framework Preset**: Next.js (se detecta automáticamente)
3. **Build Command**: `npm run build` (por defecto)
4. **Output Directory**: `.next` (por defecto)

### 3. Variables de Entorno

Configura estas variables en Vercel Dashboard:

\`\`\`env
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
GOOGLE_SITE_VERIFICATION=tu-codigo-de-verificacion
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_VERCEL_ANALYTICS=1
\`\`\`

### 4. Configuración del Dominio

1. Ve a **Settings** > **Domains**
2. Añade tu dominio personalizado
3. Configura los DNS según las instrucciones

## ⚠️ Solución de Problemas

### Error: "Function Runtimes must have a valid version"

**Causa**: Vercel detecta archivos PHP en el proyecto.

**Solución**:
\`\`\`bash
# Elimina todos los archivos PHP
find . -name "*.php" -type f -delete

# Verifica que no queden archivos PHP
find . -name "*.php" -type f

# Si el comando anterior no devuelve nada, está limpio
\`\`\`

### Error de Importación de Componentes

**Causa**: Problemas con exportaciones named vs default.

**Solución**: Verifica que las importaciones coincidan con las exportaciones:
\`\`\`typescript
// En el componente
export const MiComponente = () => { ... }
export default MiComponente

// En la importación
import { MiComponente } from './mi-componente'
// O
import MiComponente from './mi-componente'
\`\`\`

## 📊 Optimizaciones Post-Despliegue

### 1. Performance
- Verifica Core Web Vitals en Vercel Analytics
- Optimiza imágenes con Next.js Image
- Habilita compresión gzip

### 2. SEO
- Configura Google Search Console
- Verifica sitemap.xml
- Configura robots.txt

### 3. Monitoreo
- Habilita Vercel Analytics
- Configura Google Analytics
- Monitorea errores en tiempo real

## 🔧 Comandos Útiles

\`\`\`bash
# Desarrollo local
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint

# Verificar tipos TypeScript
npx tsc --noEmit
\`\`\`

## 📞 Soporte

Si encuentras problemas durante el despliegue:

1. Revisa los logs de build en Vercel Dashboard
2. Verifica que todas las dependencias estén en package.json
3. Asegúrate de que no hay archivos PHP en el proyecto
4. Contacta soporte si persisten los errores
