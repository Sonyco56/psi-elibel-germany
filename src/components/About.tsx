import { Card } from "@/components/ui/card";
import { Heart, Users, Award } from "lucide-react";

const About = () => {
  return (
    <section id="sobre-mi" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sobre Mí
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <Card className="p-8 md:p-12 shadow-medium gradient-card border-0">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground/90">
                Bachiller de la carrera de Psicología con interés en el abordaje clínico desde enfoques basados en
                evidencia. Me caracterizo por mi responsabilidad, empatía y compromiso con un ejercicio profesional
                respetuoso y consciente.
              </p>
              <p className="text-lg leading-relaxed text-foreground/90">
                Me encuentro en constante formación para potenciar mis habilidades
                terapéuticas y personales, siempre con el objetivo de brindar un acompañamiento de calidad 
                a cada persona que confía en mi trabajo.
              </p>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="p-6 text-center shadow-soft hover:shadow-medium transition-all duration-300 border-0 gradient-card">
              <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Empatía</h3>
              <p className="text-muted-foreground text-sm">
                Acompañamiento cercano y comprensivo
              </p>
            </Card>

            <Card className="p-6 text-center shadow-soft hover:shadow-medium transition-all duration-300 border-0 gradient-card">
              <Award className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Profesionalismo</h3>
              <p className="text-muted-foreground text-sm">
                Basado en evidencia científica
              </p>
            </Card>

            <Card className="p-6 text-center shadow-soft hover:shadow-medium transition-all duration-300 border-0 gradient-card">
              <Users className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Compromiso</h3>
              <p className="text-muted-foreground text-sm">
                Dedicación total al bienestar
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
