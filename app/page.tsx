"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Snowflake,
  Zap,
  Factory,
  Shield,
  Award,
  Clock,
  Menu,
  Wind,
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const productCategories = [
    {
      title: "Cámaras de Congelación",
      icon: Snowflake,
      color: "from-blue-500 to-blue-600",
      description:
        "Sistemas de refrigeración industrial de alta tecnología con rangos de temperatura desde -40°C hasta 0°C. Perfectas para conservación de alimentos, productos farmacéuticos y almacenamiento de larga duración. Incluyen cámaras modulares, túneles de congelación rápida y sistemas personalizados según las necesidades de tu negocio.",
      features: [
        "Temperatura: -40°C a 0°C",
        "Sistema modular flexible",
        "Congelación rápida disponible",
        "Eficiencia energética superior",
      ],
      image: "/images/ImgCongelador.png",
    },
    {
      title: "Puertas de Congelación",
      icon: Shield,
      color: "from-cyan-500 to-cyan-600",
      description:
        "Puertas frigoríficas de alta eficiencia con aislamiento térmico superior y sistemas de cierre hermético. Disponibles en modelos corredizos, batientes y cortinas de aire. Diseñadas para minimizar pérdidas de temperatura y optimizar el consumo energético. Fabricadas con materiales de primera calidad y herrajes industriales.",
      features: [
        "Aislamiento térmico superior",
        "Cierre hermético garantizado",
        "Cortinas de aire disponibles",
        "Modelos corredizos y batientes",
      ],
      image: "/images/puerta.png",
    },
    {
      title: "Molduras y Paneles",
      icon: Factory,
      color: "from-purple-500 to-purple-600",
      description:
        "Paneles aislantes modulares de poliuretano con acabados en acero inoxidable y galvanizado. Perfiles de aluminio de alta resistencia para ensamble perfecto. Esquineros y molduras en PVC para protección de bordes. Sistema de ensamble rápido y eficiente. Cumple con todas las normas sanitarias y de seguridad industrial.",
      features: [
        "Paneles de poliuretano premium",
        "Perfiles de aluminio resistentes",
        "Acabado en acero inoxidable",
        "Instalación rápida y eficiente",
      ],
      image: "/images/paneles.jpg",
    },
    {
      title: "Aires Acondicionados",
      icon: Wind,
      color: "from-green-500 to-green-600",
      description:
        "Equipos de refrigeración industrial de las mejores marcas internacionales. Compresores, condensadores y evaporadores de alta potencia. Sistemas de climatización con control de temperatura y humedad. Unidades condensadoras con tecnología inverter para máximo ahorro energético. Incluye instalación y puesta en marcha.",
      features: [
        "Tecnología inverter",
        "Control total de clima",
        "Marcas internacionales",
        "Alta potencia y eficiencia",
      ],
      image: "/images/acondicionado.jpg",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % productCategories.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + productCategories.length) % productCategories.length)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-primary-foreground font-bold text-base sm:text-lg">
              <Image
                src="/hielo.ico"
                alt="ICE ROOM"
                width={50}
                height={24}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-bold text-lg sm:text-xl">ICE ROOM</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link href="#inicio" className="text-sm font-medium hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link href="#nosotros" className="text-sm font-medium hover:text-primary transition-colors">
              Nosotros
            </Link>
            <Link href="#productos" className="text-sm font-medium hover:text-primary transition-colors">
              Productos
            </Link>
            <Link href="#porque-elegirnos" className="text-sm font-medium hover:text-primary transition-colors">
              ¿Por qué elegirnos?
            </Link>
            <Link href="#contacto" className="text-sm font-medium hover:text-primary transition-colors">
              Contacto
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden sm:flex text-sm">
              <Link href="#contacto">Solicitar Cotización</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-background">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <Link
                href="#inicio"
                className="text-sm font-medium hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="#nosotros"
                className="text-sm font-medium hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                Nosotros
              </Link>
              <Link
                href="#productos"
                className="text-sm font-medium hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                Productos
              </Link>
              <Link
                href="#porque-elegirnos"
                className="text-sm font-medium hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                ¿Por qué elegirnos?
              </Link>
              <Link
                href="#contacto"
                className="text-sm font-medium hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </Link>
              <Button asChild className="w-full mt-2" onClick={() => setMobileMenuOpen(false)}>
                <Link href="#contacto">Solicitar Cotización</Link>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      >
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-balance text-white">
                El socio de confianza en{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  almacenamiento en frío
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 text-pretty leading-relaxed">
                Aprovechando la mayor producción y confiabilidad única respaldada por la presencia global de excelencia
                en ingeniería.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <Button size="lg" asChild className="text-base w-full sm:w-auto">
                  <Link href="#contacto">Solicitar Cotización</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="text-base bg-white/10 border-white/20 text-white hover:bg-white/20 w-full sm:w-auto"
                >
                  <Link href="#productos">Ver Productos</Link>
                </Button>
              </div>
            </div>

            {/* Right Content - Cold Storage Image */}
            <div className="relative order-first lg:order-last">
              <div className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden">
                <Image
                  src="/images/ImgCongelador.png"
                  alt="RSG Cold Storage Facilities"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Bar */}
      <section className="bg-primary text-primary-foreground py-3 sm:py-4 border-b">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm">
            <a href="tel:+525512345678" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">+52 (55) 1234-5678</span>
            </a>
            <a
              href="mailto:ventas@rsgcoldstorage.com"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">ventas@rsgcoldstorage.com</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Ciudad de México, México</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">Sobre Nosotros</h2>
            <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed px-4">
              ICE ROOM es líder en la fabricación y venta de cámaras de congelación de alta calidad para la
              industria alimentaria, farmacéutica y logística.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <Card className="border-2">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Factory className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">Giro de la Empresa</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Diseño, fabricación e instalación de sistemas de refrigeración industrial y cámaras frigoríficas de
                  última generación.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">Misión</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Brindamos soluciones confiables en aire acondicionado y refrigeración, con servicios de calidad enfocados en el confort y la confianza del cliente.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-3 sm:space-y-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Snowflake className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">Visión</h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Ser líderes en América Latina en refrigeración industrial, reconocidos por nuestra innovación y excelencia.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section - Carousel */}
      <section id="productos" className="py-16 sm:py-20 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">Nuestros Productos</h2>
            <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed px-4">
              Explora nuestras categorías de productos especializados en refrigeración industrial. Para consultas
              específicas, contáctanos por WhatsApp.
            </p>
          </div>

          {/* Carousel */}
          <div className="relative max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {productCategories.map((category, index) => {
                  const IconComponent = category.icon
                  return (
                    <div key={index} className="min-w-full px-2 sm:px-4">
                      <Card className="border-2 overflow-hidden">
                        <div className="grid md:grid-cols-2 gap-0">
                          {/* Image Side */}
                          <div className="relative h-64 md:h-auto bg-gradient-to-br from-slate-100 to-slate-50">
                            <Image
                              src={category.image}
                              alt={category.title}
                              fill
                              className="object-cover"
                            />
                            <div
                              className={`absolute top-4 left-4 w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center shadow-lg`}
                            >
                              <IconComponent className="h-7 w-7 text-white" />
                            </div>
                          </div>

                          {/* Content Side */}
                          <CardContent className="p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                            <div className="space-y-4 sm:space-y-6">
                              <div>
                                <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-balance">{category.title}</h3>
                                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                                  {category.description}
                                </p>
                              </div>

                              <div className="space-y-2">
                                <p className="font-semibold text-sm">Características destacadas:</p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {category.features.map((feature, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                                    >
                                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <Button
                              asChild
                              size="lg"
                              className="w-full mt-6 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600"
                            >
                              <a
                                href="https://wa.me/525512345678?text=Hola,%20me%20interesa%20información%20sobre%20sus%20productos%20de%20refrigeración"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2"
                              >
                                <MessageCircle className="h-5 w-5" />
                                Consultar por WhatsApp
                              </a>
                            </Button>
                          </CardContent>
                        </div>
                      </Card>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-background shadow-lg border-2 hover:bg-primary hover:text-primary-foreground"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-background shadow-lg border-2 hover:bg-primary hover:text-primary-foreground"
              onClick={nextSlide}
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6 sm:mt-8">
              {productCategories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                  }`}
                  aria-label={`Ir a categoría ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        id="porque-elegirnos"
        className="py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-primary/5"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">¿Por qué elegirnos?</h2>
            <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed px-4">
              Nos distinguimos por nuestro compromiso con la calidad, innovación y satisfacción del cliente.
            </p>
          </div>

          {/* Stats Banner */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            <div className="bg-background rounded-xl p-4 sm:p-6 text-center border-2 shadow-sm">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">500+</div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">Instalaciones Exitosas</div>
            </div>
            <div className="bg-background rounded-xl p-4 sm:p-6 text-center border-2 shadow-sm">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">15+</div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">Años de Experiencia</div>
            </div>
            <div className="bg-background rounded-xl p-4 sm:p-6 text-center border-2 shadow-sm">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">98%</div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">Satisfacción del Cliente</div>
            </div>
            <div className="bg-background rounded-xl p-4 sm:p-6 text-center border-2 shadow-sm">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-1 sm:mb-2">24/7</div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium">Soporte Técnico</div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold">Calidad Garantizada</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      Certificaciones internacionales ISO 9001 y estándares de calidad en todos nuestros productos.
                      Garantía extendida de hasta 5 años.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Zap className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold">Eficiencia Energética</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      Tecnología que reduce hasta un 40% el consumo energético comparado con sistemas tradicionales.
                      Certificación Energy Star.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Award className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold">Experiencia Comprobada</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      Más de 15 años en el mercado con 500+ instalaciones exitosas en toda Latinoamérica. Líderes
                      reconocidos del sector.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold">Soporte 24/7</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      Equipo técnico altamente capacitado disponible las 24 horas para mantenimiento preventivo y
                      soporte de emergencia.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-16 sm:py-20 md:py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">Contáctanos</h2>
              <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed px-4">
                Estamos listos para ayudarte con tu proyecto. Comunícate con nosotros.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
              {/* Contact Info Card */}
              <Card className="border-2">
                <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">Información de Contacto</h3>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Phone className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-bold text-base sm:text-lg mb-2">Teléfono</p>
                        <a
                          href="tel:+525512345678"
                          className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors block"
                        >
                          +52 (55) 1234-5678
                        </a>
                        <a
                          href="tel:+525598765432"
                          className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors block"
                        >
                          +52 (55) 9876-5432
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Mail className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-bold text-base sm:text-lg mb-2">Email</p>
                        <a
                          href="mailto:ventas@rsgcoldstorage.com"
                          className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors block break-all"
                        >
                          ventas@rsgcoldstorage.com
                        </a>
                        <a
                          href="mailto:info@rsgcoldstorage.com"
                          className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors block break-all"
                        >
                          info@rsgcoldstorage.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <MapPin className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-bold text-base sm:text-lg mb-2">Ubicación</p>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          Av. Insurgentes Sur 1234
                          <br />
                          Col. Del Valle, C.P. 03100
                          <br />
                          Ciudad de México, México
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <p className="font-bold text-base sm:text-lg mb-3">Horario de Atención</p>
                      <div className="space-y-1 text-sm sm:text-base text-muted-foreground">
                        <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                        <p>Sábados: 9:00 AM - 2:00 PM</p>
                        <p className="text-primary font-semibold">Emergencias: 24/7</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Form */}
              <Card className="border-2">
                <CardContent className="pt-6 sm:pt-8 pb-6 sm:pb-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6">Solicitar Cotización</h3>
                  <form className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold mb-2">
                        Nombre Completo
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="Tu nombre completo"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold mb-2">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        placeholder="+52 (55) 1234-5678"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="product" className="block text-sm font-semibold mb-2">
                        Producto de Interés
                      </label>
                      <select
                        id="product"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                        required
                      >
                        <option value="">Selecciona un producto</option>
                        <option value="camaras-congelacion">Cámaras de Congelación</option>
                        <option value="puertas">Puertas de Congelación</option>
                        <option value="molduras">Molduras y Paneles</option>
                        <option value="aires">Aires Acondicionados</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold mb-2">
                        Mensaje
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-2 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm sm:text-base"
                        placeholder="Cuéntanos sobre tu proyecto..."
                        required
                      ></textarea>
                    </div>
                    <Button type="submit" size="lg" className="w-full text-sm sm:text-base">
                      Enviar Solicitud
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Google Maps */}
            <Card className="overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.7854874678855!2d-99.17816!3d19.375367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sAv.%20Insurgentes%20Sur%2C%20Del%20Valle%2C%20Benito%20Ju%C3%A1rez%2C%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación RSG Cold Storage"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 py-10 sm:py-12 border-t">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-base sm:text-lg">
                  RSG
                </div>
                <span className="font-bold text-lg sm:text-xl text-white">Cold Storage</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Soluciones profesionales de refrigeración industrial para empresas que buscan calidad y eficiencia.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-base sm:text-lg">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#inicio" className="hover:text-primary transition-colors">
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link href="#nosotros" className="hover:text-primary transition-colors">
                    Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#productos" className="hover:text-primary transition-colors">
                    Productos
                  </Link>
                </li>
                <li>
                  <Link href="#contacto" className="hover:text-primary transition-colors">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-base sm:text-lg">Servicios</h4>
              <ul className="space-y-2 text-sm">
                <li>Diseño e Instalación</li>
                <li>Mantenimiento Preventivo</li>
                <li>Reparación y Soporte</li>
                <li>Asesoría Técnica</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-base sm:text-lg">Contacto</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href="tel:+525512345678" className="hover:text-primary transition-colors">
                    +52 (55) 1234-5678
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <a href="mailto:ventas@rsgcoldstorage.com" className="hover:text-primary transition-colors break-all">
                    ventas@rsgcoldstorage.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  <span>Ciudad de México, México</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 sm:pt-8 border-t border-slate-800 text-center text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} RSG Cold Storage. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/525512345678?text=Hola,%20me%20interesa%20información%20sobre%20sus%20productos%20de%20refrigeración"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 group-hover:animate-pulse" />
        <span className="absolute -top-12 right-0 bg-slate-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          ¡Escríbenos!
        </span>
      </a>
    </div>
  )
}
