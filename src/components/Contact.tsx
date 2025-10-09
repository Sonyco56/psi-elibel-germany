import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send, Instagram, Linkedin } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombres: "",
    edad: "",
    correo: "",
    asunto: "",
    mensaje: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.nombres || !formData.edad || !formData.correo || !formData.asunto || !formData.mensaje) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    // Validación de edad mínima
    if (parseInt(formData.edad) < 18) {
      toast({
        title: "Error",
        description: "Debes tener al menos 18 años para solicitar una consulta",
        variant: "destructive",
      });
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.correo)) {
      toast({
        title: "Error",
        description: "Por favor ingresa un correo electrónico válido",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Crear FormData para el envío del formulario
    const formDataToSend = new FormData();
    formDataToSend.append('nombres', formData.nombres);
    formDataToSend.append('edad', formData.edad);
    formDataToSend.append('correo', formData.correo);
    formDataToSend.append('asunto', formData.asunto);
    formDataToSend.append('mensaje', formData.mensaje);

    // Enviar datos a Formspree
    const response = await fetch("https://formspree.io/f/xqaybgdk", {
      method: "POST",
      body: formDataToSend,
      headers: {
        'Accept': 'application/json'
      }
    });

      if (response.ok) {
        toast({
          title: "¡Mensaje enviado!",
          description: "Me pondré en contacto contigo lo antes posible.",
        });

        // Limpiar formulario
        setFormData({
          nombres: "",
          edad: "",
          correo: "",
          asunto: "",
          mensaje: "",
        });
      } else {
        throw new Error("Error al enviar el formulario");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Contacto
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estoy aquí para acompañarte en tu proceso. Agenda tu primera consulta
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="md:col-span-2 space-y-6">
              <Card className="p-6 shadow-soft border-0 gradient-card">
                <h3 className="text-xl font-bold text-foreground mb-6">
                  Información de Contacto
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Email</p>
                      <a 
                        href="mailto:esalasgermany@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        esalasgermany@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary/10 rounded-full">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Teléfono</p>
                      <a 
                        href="tel:937372177"
                        className="text-muted-foreground hover:text-secondary transition-colors"
                      >
                        937372177
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-full">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Ubicación</p>
                      <p className="text-muted-foreground">Lima, Perú</p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="pt-6 border-t border-border">
                  <p className="font-semibold text-foreground mb-4 text-center">Sígueme en:</p>
                  <div className="flex justify-center gap-4">
                    <a
                      href="https://www.instagram.com/elibelgermany?igsh=MXhlaG1ucmZ1eWliMw%3D%3D&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5 text-primary" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/zahira-elibel-salas-germany-15772634a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5 text-primary" />
                    </a>
                    <a
                      href="https://www.tiktok.com/@elibelgermany11?_t=ZS-90EJYnM7yPC&_r=1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors"
                      aria-label="TikTok"
                    >
                      <FaTiktok className="w-5 h-5 text-primary" />
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-primary/5 border-primary/20 shadow-soft">
                <p className="text-sm text-foreground/80">
                  <span className="font-semibold block mb-2">Horario de Atención:</span>
                  Coordinamos los horarios de manera personalizada según tu disponibilidad.
                </p>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-3">
              <Card className="p-8 shadow-medium border-0 gradient-card">
                <form onSubmit={handleSubmit} className="space-y-6" action="https://formspree.io/f/xqaybgdk" method="POST">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombres">Nombres completos *</Label>
                      <Input
                        id="nombres"
                        name="nombres"
                        value={formData.nombres}
                        onChange={handleChange}
                        placeholder="Tu nombre completo"
                        className="bg-background/50 border-border/50 focus:border-primary/50"
                        required
                      />
                      <Label htmlFor="edad">Edad *</Label>
                      <Input
                        id="edad"
                        name="edad"
                        type="number"
                        min="18"
                        placeholder="Tu edad"
                        value={formData.edad}
                        onChange={handleChange}
                        className="bg-background/50 border-border/50 focus:border-primary/50"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="correo">Correo electrónico *</Label>
                    <Input
                      id="correo"
                      name="correo"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.correo}
                      onChange={handleChange}
                      className="bg-background/50 border-border/50 focus:border-primary/50"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="asunto">Asunto *</Label>
                    <Input
                      id="asunto"
                      name="asunto"
                      type="text"
                      value={formData.asunto}
                      onChange={handleChange}
                      placeholder="Motivo de consulta"
                      className="bg-background/50 border-border/50 focus:border-primary/50"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje">Mensaje *</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntame un poco sobre lo que te gustaría trabajar en el proceso de acompañamiento..."
                      className="bg-background/50 border-border/50 focus:border-primary/50 resize-none"
                      rows={6}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    variant="hero"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    * Todos los campos son obligatorios
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
