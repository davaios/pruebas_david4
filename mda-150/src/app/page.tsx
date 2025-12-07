import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Zap,
  Target,
  LineChart,
  Award,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Play,
  Star,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Diagnóstico Cognitivo",
    description:
      "Creamos tu perfil de aprendizaje único para personalizar cada experiencia",
    color: "indigo",
  },
  {
    icon: Target,
    title: "Skill Graph Interactivo",
    description:
      "Visualiza tu progreso en un mapa de habilidades con dependencias claras",
    color: "purple",
  },
  {
    icon: Zap,
    title: "Práctica con IA",
    description:
      "Ejercicios generados dinámicamente y evaluados por inteligencia artificial",
    color: "amber",
  },
  {
    icon: LineChart,
    title: "Feedback en Tiempo Real",
    description:
      "Correcciones inmediatas mientras trabajas, no después",
    color: "emerald",
  },
  {
    icon: Award,
    title: "Certificación Verificable",
    description:
      "Credenciales digitales con metadatos de progreso y competencias",
    color: "rose",
  },
  {
    icon: Clock,
    title: "Aprendizaje Acelerado",
    description:
      "Domina competencias en 150 horas, no en 10,000",
    color: "cyan",
  },
]

const testimonials = [
  {
    name: "María García",
    role: "Data Analyst en Tech Corp",
    quote:
      "En 3 meses pasé de no saber Python a conseguir mi primer trabajo en data science. El sistema de práctica deliberada es increíble.",
    rating: 5,
  },
  {
    name: "Carlos López",
    role: "Estudiante de Ingeniería",
    quote:
      "La personalización es real. El sistema detectó que aprendo mejor con ejercicios prácticos y adaptó todo el contenido.",
    rating: 5,
  },
  {
    name: "Ana Martínez",
    role: "Product Manager",
    quote:
      "Nuestra institución vio un 40% de mejora en las tasas de empleabilidad desde que implementamos MDA-150.",
    rating: 5,
  },
]

const stats = [
  { value: "150h", label: "Tiempo promedio de dominio" },
  { value: "94%", label: "Tasa de finalización" },
  { value: "40%", label: "Mejora en empleabilidad" },
  { value: "5€/mes", label: "Precio por estudiante" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                MDA-150
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900">
                Características
              </a>
              <a href="#how-it-works" className="text-slate-600 hover:text-slate-900">
                Cómo funciona
              </a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900">
                Precios
              </a>
              <a href="#testimonials" className="text-slate-600 hover:text-slate-900">
                Testimonios
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/login">Iniciar sesión</Link>
              </Button>
              <Button asChild>
                <Link href="/register">
                  Empezar gratis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="gradient" className="mb-6">
              Marco de Dominio Acelerado
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Domina competencias profesionales en{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                150 horas
              </span>
              , no en 10,000
            </h1>
            <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
              Plataforma de aprendizaje acelerado con IA generativa. Compresión cognitiva,
              práctica deliberada sintética y feedback en tiempo real.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="xl" asChild>
                <Link href="/register">
                  Comenzar ahora — Es gratis
                  <Sparkles className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href="#how-it-works">
                  <Play className="w-5 h-5 mr-2" />
                  Ver cómo funciona
                </Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Sin tarjeta de crédito. 14 días de prueba gratuita.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Las 6 fases del Marco de Dominio Acelerado
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Un sistema científicamente diseñado para maximizar tu aprendizaje
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Cómo funciona
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Tu viaje hacia el dominio profesional en 4 pasos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: "Diagnóstico",
                description: "Completa el assessment cognitivo para crear tu perfil personalizado",
              },
              {
                step: 2,
                title: "Elige tu ruta",
                description: "Selecciona la competencia profesional que quieres dominar",
              },
              {
                step: 3,
                title: "Practica",
                description: "Ejercicios adaptados a tu nivel con feedback de IA en tiempo real",
              },
              {
                step: 4,
                title: "Certifícate",
                description: "Obtén credenciales verificables de tus nuevas competencias",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Precios simples y transparentes
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Acceso ilimitado al aprendizaje acelerado
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Student Plan */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">Estudiante</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">5€</span>
                  <span className="text-slate-500">/mes</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {[
                    "1 ruta de aprendizaje",
                    "Ejercicios con IA",
                    "Dashboard de progreso",
                    "Certificados digitales",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline" asChild>
                  <Link href="/register">Comenzar</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-2 border-indigo-500 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="gradient">Más popular</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">Pro</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">15€</span>
                  <span className="text-slate-500">/mes</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {[
                    "Todas las rutas de aprendizaje",
                    "Ejercicios ilimitados con IA",
                    "Interfaces efímeras",
                    "Análisis avanzado",
                    "Soporte prioritario",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" asChild>
                  <Link href="/register">Comenzar</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Institution Plan */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">Institución</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">3€</span>
                  <span className="text-slate-500">/estudiante/mes</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {[
                    "Todo de Pro",
                    "Panel de administración",
                    "Gestión de estudiantes",
                    "Reportes personalizados",
                    "Integración LMS (LTI)",
                    "Soporte dedicado",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant="outline">
                  Contactar ventas
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Lo que dicen nuestros estudiantes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6">&quot;{testimonial.quote}&quot;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Comienza tu viaje de aprendizaje acelerado hoy
          </h2>
          <p className="mt-4 text-xl text-white/80">
            Únete a miles de estudiantes que ya están dominando competencias profesionales
          </p>
          <div className="mt-10">
            <Button size="xl" className="bg-white text-indigo-600 hover:bg-slate-100" asChild>
              <Link href="/register">
                Crear cuenta gratis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">MDA-150</span>
            </div>
            <nav className="flex items-center gap-8">
              <a href="#" className="text-slate-400 hover:text-white text-sm">
                Términos
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm">
                Privacidad
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm">
                Contacto
              </a>
            </nav>
            <p className="text-slate-400 text-sm">
              © 2024 MDA-150. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
