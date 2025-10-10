import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

const Services = () => {

  return (
    <section id="servicios" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">@ser
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Servicios
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Atención psicológica profesional con enfoques basados en evidencia 
              para tu bienestar integral
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="p-10 shadow-strong border-0 gradient-card group cursor-pointer">
              <div className="p-5 bg-primary/10 rounded-full w-fit mb-8 mx-auto transition-all duration-300 hover:scale-110">
                <Heart className="w-12 h-12 text-primary animate-heartbeat" style={{
                  animation: 'heartbeat 2s ease-in-out infinite'
                }} />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
                Acompañamiento Psicológico
              </h3>
              <p className="text-muted-foreground leading-relaxed text-center text-lg">
                Sesiones individuales en modalidad virtual, diseñadas para acompañarte 
                en tu proceso de crecimiento personal y bienestar emocional. Utilizando enfoques 
                basados en evidencia como DBT y Terapia de Aceptación y Compromiso, te ayudo a 
                desarrollar habilidades para vivir una vida con mayor sentido y equilibrio.
              </p>
            </Card>
          </div>

          <div className="grid md:grid-cols-1 gap-6 mt-12">
            <Card className="p-8 bg-primary/5 border-primary/20 shadow-medium">
              <div className="text-center">
                <h3 className="text-xl font-bold text-foreground mb-4">
                Experiencia y conocimiento
                </h3>
                <p className="text-muted-foreground">
                  Problemas de ansiedad, estrés, ruptura amorosa, desregulación emocional, 
                  duelo. Exploración de objetivos personales, establecimiento de límites, habilidades sociales, 
                  autopercepción.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
