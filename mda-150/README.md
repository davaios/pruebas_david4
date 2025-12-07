# MDA-150: Plataforma de Aprendizaje Acelerado con IA

MDA-150 (Marco de Dominio Acelerado) es una plataforma SaaS que permite a instituciones educativas ofrecer a sus estudiantes un sistema de aprendizaje acelerado basado en IA generativa. La propuesta de valor central es reducir el tiempo necesario para dominar una competencia profesional de las tradicionales 10.000 horas a aproximadamente 150 horas.

## Características Principales

### Las 6 Fases del Framework MDA-150

1. **Diagnóstico Cognitivo Inicial**
   - Assessment adaptativo
   - Detector de estilo cognitivo (Visual, Auditivo, Kinestésico, Lectura/Escritura)
   - Mapa de conocimientos previos
   - Objetivos personalizados

2. **Descomposición Dinámica de Habilidades**
   - Skill Graph interactivo
   - Detección de micro-habilidades ocultas
   - Priorización adaptativa
   - Estimación temporal por nodo

3. **Práctica Deliberada Sintética**
   - Generador de escenarios con IA (Claude API)
   - Dificultad adaptativa
   - Variación contextual
   - Práctica espaciada inteligente

4. **Interfaces Efímeras Personalizadas**
   - UI generativa según necesidad
   - Herramientas de un solo uso
   - Zero fricción

5. **Evaluación en Tiempo Real**
   - Feedback inline
   - Dashboard de KPIs de aprendizaje
   - Detección de frustración
   - Reajuste adaptativo

6. **Consolidación y Transferencia**
   - Proyectos capstone
   - Portfolio verificable
   - Certificación MDA-150

## Stack Tecnológico

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Supabase
- **Base de Datos**: PostgreSQL (Supabase)
- **IA**: Anthropic Claude API
- **Pagos**: Stripe
- **Autenticación**: Supabase Auth
- **Estado**: Zustand

## Instalación

### Prerrequisitos

- Node.js 18+
- npm
- Cuenta de Supabase
- Cuenta de Stripe
- API Key de Anthropic

### Pasos

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   ```

   Edita `.env.local` con tus credenciales.

3. **Configurar la base de datos**

   Ejecuta las migraciones en tu proyecto de Supabase:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_data.sql`

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000)

## Estructura del Proyecto

```
mda-150/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Rutas de autenticación
│   │   ├── (dashboard)/       # Dashboard del estudiante
│   │   └── api/               # API Routes
│   ├── components/
│   │   ├── ui/                # Componentes UI base
│   │   ├── auth/              # Componentes de autenticación
│   │   ├── assessment/        # Componentes de diagnóstico
│   │   ├── skills/            # Skill Graph
│   │   └── practice/          # Ejercicios y práctica
│   ├── lib/                   # Utilidades y configuraciones
│   ├── services/              # Servicios (IA, Stripe)
│   ├── stores/                # Estado global (Zustand)
│   └── types/                 # TypeScript types
├── supabase/
│   └── migrations/            # Migraciones SQL
└── public/                    # Archivos estáticos
```

## Modelo de Negocio

| Plan | Precio | Características |
|------|--------|-----------------|
| Estudiante | 5€/mes | 1 ruta, ejercicios con IA, certificados |
| Pro | 15€/mes | Todas las rutas, interfaces efímeras, análisis avanzado |
| Institución | 3€/estudiante/mes | Todo + panel admin, integración LMS |

## Scripts Disponibles

```bash
npm run dev       # Desarrollo
npm run build     # Build de producción
npm run start     # Servidor de producción
npm run lint      # Linting
```

## Licencia

MIT
