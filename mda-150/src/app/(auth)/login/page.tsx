import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
  title: "Iniciar sesión | MDA-150",
  description: "Accede a tu cuenta de MDA-150 para continuar tu aprendizaje acelerado",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  )
}
