import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      institution: "Instituto Nacional de Enfermedades Neoplásicas (INEN)",
      period: "Julio - Diciembre 2024",
      type: "Internado",
      activities: [
        "Acompañamiento psicológico a pacientes hospitalizados en diferentes áreas (Cirugía, Quimioterapia, Cuidados Paliativos)",
        "Acompañamiento en casos de personas al final de la vida",
        "Acompañamiento en duelo por pérdida",
        "Elaboración de notas clínicas por paciente atendido",
        "Charlas a pacientes en sala de espera sobre salud mental en el ámbito oncológico",
        "Presentaciones de caso y exposiciones temáticas",
      ],
    },
    {
      institution: "Centro de Salud Chacra Colorada, Breña",
      period: "Febrero - Julio 2024",
      type: "Internado",
      activities: [
        "Sesiones de Orientación y Consejería principalmente a adultos",
        "Diseño y ejecución de talleres para pacientes con ansiedad y depresión",
        "Talleres para sobrevivientes de violencia y para agresores",
        "Orientación y Consejería en visitas domiciliarias",
        "Charlas a maestros, estudiantes y padres de familia",
        "Llenado de documentos administrativos MINSA (HIS y FUA)",
        "Tamizaje en campañas de salud",
      ],
    },
    {
      institution: "Centro Integral del Adulto Mayor (CIAM)",
      period: "Enero 2025",
      type: "Internado",
      activities: [
        "Tamizaje de deterioro cognitivo a adultos mayores inscritos",
        "Talleres de estimulación cognitiva",
        "Sesiones de Orientación y Consejería en campañas de salud",
      ],
    },
    {
      institution: "Centro de Salud Mental Comunitario Tocache – San Martín",
      period: "",
      type: "Voluntariado",
      activities: [
        "Participación como practicante en psicoterapia individual",
        "Facilitación de talleres y grupos de ayuda mutua con mujeres víctimas de violencia",
      ],
    },
  ];

  return (
    <section id="experiencia" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Experiencia Profesional
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="p-8 shadow-medium hover:shadow-strong transition-all duration-300 border-0 gradient-card"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="p-4 bg-secondary/10 rounded-full w-fit">
                    <Briefcase className="w-8 h-8 text-secondary" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {exp.institution}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3">
                        {exp.period && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                        )}
                        <Badge variant="secondary">{exp.type}</Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {exp.activities.map((activity, actIndex) => (
                        <div key={actIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                          <p className="text-foreground/90 leading-relaxed">{activity}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-12 p-8 bg-accent/10 border-accent/30 shadow-medium">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-foreground">
                Áreas de Especialización
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                <Badge variant="outline" className="text-sm">Psico-oncología</Badge>
                <Badge variant="outline" className="text-sm">Atención en Crisis</Badge>
                <Badge variant="outline" className="text-sm">Violencia y Trauma</Badge>
                <Badge variant="outline" className="text-sm">Adulto Mayor</Badge>
                <Badge variant="outline" className="text-sm">Salud Mental Comunitaria</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
