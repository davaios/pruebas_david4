import { RegisterForm } from "@/components/auth/register-form"

export const metadata = {
  title: "Crear cuenta | MDA-150",
  description: "Regístrate en MDA-150 y comienza tu viaje de aprendizaje acelerado con IA",
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </div>
  )
}
