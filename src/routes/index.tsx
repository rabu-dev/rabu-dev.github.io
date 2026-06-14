import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '#/components/layout/Card'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <section
      role="main"
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-primary/5 to-background px-4 py-12"
    >
      {/* Hero */}
      <div className="text-center max-w-3xl mb-12 space-y-6">
        <h1 className={cn('text-4xl font-bold tracking-tight sm:text-5xl')}>
          Bienvenido a la Demo Premium
        </h1>
        <p className="text-lg text-muted-foreground">
          Explora una interfaz limpia, moderna y altamente accesible.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild>
            <Link to="/dashboard" className="px-6 py-3">
              Ir al Dashboard
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/profile" className="px-6 py-3">
              Ver Perfil
            </Link>
          </Button>
        </div>
      </div>
      {/* Features */}
      <div className="grid w-full max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>Característica {i}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Descripción breve de la característica número {i} que destaca su
                valor.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
