import { Card } from "@/components/ui/card";
import { GraduationCap, BookOpen } from "lucide-react";

const Education = () => {
  const mainEducation = {
    title: "Bachiller en Psicología",
    institution: "Universidad Peruana Cayetano Heredia"
  };

  const complementaryEducation = [
    "Entrenamiento en Habilidades DBT Nivel I: Bases y principios del análisis desde la DBT",
    "Entrenamiento en Habilidades DBT Nivel II: Protocolos específicos de intervención",
    "Taller Introductorio en Trauma: Diferencia entre terapia estándar y terapia para trauma",
    "Formación en Terapia de Aceptación y Compromiso",
    "Entrenamiento en conducta verbal y análisis de casos clínicos",
    "Entrenamientos basados en evidencia",
  ];

  return (
    <section id="formacion" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Formación Académica
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          {/* Main Education */}
          <Card className="p-8 md:p-10 mb-12 shadow-medium border-0 gradient-card">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-primary/10 rounded-full">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {mainEducation.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-2">
                  {mainEducation.institution}
                </p>
              </div>
            </div>
          </Card>

          {/* Complementary Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-7 h-7 text-secondary" />
              <h3 className="text-2xl font-bold text-foreground">
                Formación Complementaria
              </h3>
            </div>

            <Card className="p-8 shadow-soft border-0 gradient-card">
              <ul className="space-y-3 text-muted-foreground">
                {complementaryEducation.map((course, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
