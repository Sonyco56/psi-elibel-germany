import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import heroImage from "@/assets/hero-therapy.jpg";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Espacio de terapia profesional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-secondary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
              Elibel Salas Germany
            </h1>
            <p className="text-2xl md:text-3xl text-primary-foreground/95 font-light">
              Bachiller en Psicología
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-primary-foreground/90 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>Lima, Perú</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              <span>937372177</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <span>esalasgermany@gmail.com</span>
            </div>
          </div>

          <div className="pt-6">
            <Button 
              size="lg" 
              variant="hero"
              onClick={scrollToContact}
              className="text-lg px-10 py-6 h-auto"
            >
              Agenda tu Consulta
            </Button>
          </div>

          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed pt-4">
            Acompañamiento psicológico con enfoques basados en evidencia. 
            Especializada en terapias contextuales y terapia de conducta.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
