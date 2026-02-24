import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight, Download, BookOpen, Zap, Cpu, GraduationCap, LogOut } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, logout, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("1eso");

  const practicesData = {
    "1eso": {
      title: "1r d'ESO - Fonaments de Robòtica",
      description: "Introducció als components bàsics, sensors i programació seqüencial",
      color: "from-blue-500 to-blue-600",
      practices: [
        { num: "1.1-1.10", name: "Programació Seqüencial", desc: "Moviments bàsics, motors i primeres ordres" },
        { num: "1.11-1.20", name: "Sensors Bàsics", desc: "Tacte, color, infrarojos i primeres decisions" },
        { num: "1.21-1.30", name: "Projectes Integrats", desc: "Robots evita-obstacles, seguidors de línies simples" }
      ]
    },
    "2eso": {
      title: "2n d'ESO - Condicionals i Bucles",
      description: "Estructures de control avançades, algorismes de navegació",
      color: "from-orange-500 to-orange-600",
      practices: [
        { num: "2.1-2.10", name: "Condicionals Avançats", desc: "Si/Llavors/Sinó, lògica AND/OR, prioritats" },
        { num: "2.11-2.20", name: "Bucles i Iteració", desc: "Bucles amb sensors, temporitzadors, comptadors" },
        { num: "2.21-2.30", name: "Sensors Avançats", desc: "Color, ultrasònic, gir - navegació complexa" }
      ]
    },
    "3eso": {
      title: "3r d'ESO - Algorismes i Autonomia",
      description: "Programació modular, algorismes de cerca, control PID",
      color: "from-purple-500 to-purple-600",
      practices: [
        { num: "3.1-3.8", name: "Programació Modular", desc: "Blocs personalitzats, funcions, variables globals/locals" },
        { num: "3.9-3.21", name: "Algorismes Avançats", desc: "PID, A*, mapatge, localització, recerca autònoma" },
        { num: "3.22-3.30", name: "Projectes Autònoms", desc: "Robots de manipulació, neteja intel·ligent, lluita de sumo" }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>Robòtica EV3</h1>
              <p className="text-xs text-slate-600">Pràctiques ESO</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#courses" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Cursos</a>
            <a href="#resources" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Recursos</a>
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-600">{user?.name || user?.email}</span>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => logout()}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sortir
                </Button>
              </div>
            ) : (
              <Button 
                size="sm"
                onClick={() => window.location.href = getLoginUrl()}
              >
                Iniciar Sessió
              </Button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-sm font-semibold text-blue-700">90 Pràctiques Completes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight" style={{ fontFamily: "'Merriweather', serif" }}>
            Aprèn Robòtica amb LEGO EV3 Mindstorms
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Currículo completo de robòtica educativa per a 1r, 2n i 3r de la ESO. 30 pràctiques per curs amb muntatge, programació, criteris d'avaluació i ampliacions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              <Download className="w-4 h-4 mr-2" />
              Descarregar Tots els Materials
            </Button>
            <Button size="lg" variant="outline">
              Explorar Pràctiques
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-12 grid md:grid-cols-3 gap-8">
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition">
          <CardHeader>
            <BookOpen className="w-8 h-8 text-blue-600 mb-2" />
            <CardTitle>Completes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Cada pràctica inclou muntatge, programació, criteris d'avaluació i ampliacions.</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition">
          <CardHeader>
            <Zap className="w-8 h-8 text-orange-600 mb-2" />
            <CardTitle>Progressives</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Dificultat creixent al llarg de cada curs i coherència entre cursos.</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition">
          <CardHeader>
            <GraduationCap className="w-8 h-8 text-purple-600 mb-2" />
            <CardTitle>Avaluables</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Sistema de qualificació del 1 al 4 per a cada pràctica.</p>
          </CardContent>
        </Card>
      </section>

      {/* Courses Section */}
      <section id="courses" className="container py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center" style={{ fontFamily: "'Merriweather', serif" }}>Cursos</h2>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto mb-8 grid-cols-3">
            <TabsTrigger value="1eso">1r ESO</TabsTrigger>
            <TabsTrigger value="2eso">2n ESO</TabsTrigger>
            <TabsTrigger value="3eso">3r ESO</TabsTrigger>
          </TabsList>

          {Object.entries(practicesData).map(([key, data]) => (
            <TabsContent key={key} value={key} className="space-y-6">
              <div className={`bg-gradient-to-r ${data.color} rounded-lg p-8 text-white`}>
                <h3 className="text-2xl font-bold" style={{ fontFamily: "'Merriweather', serif" }}>{data.title}</h3>
                <p className="text-white/90">{data.description}</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {data.practices.map((block, idx) => (
                  <Card key={idx} className="border-slate-200 hover:border-slate-300 hover:shadow-lg transition">
                    <CardHeader>
                      <CardTitle className="text-lg">{block.name}</CardTitle>
                      <CardDescription className="text-base font-semibold text-slate-900">
                        Pràctiques {block.num}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 mb-4">{block.desc}</p>
                      <Link href={key === "1eso" ? "/1eso" : "#"}>
                        <Button variant="ghost" className="w-full justify-between">
                          Veure detalls
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Resources Section */}
      <section id="resources" className="container py-16 bg-white/50 rounded-2xl my-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center" style={{ fontFamily: "'Merriweather', serif" }}>Recursos Descargables</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Pràctiques Completes</CardTitle>
              <CardDescription>Tots els documents en format PDF</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Descàrrega tots els documents de les pràctiques de 1r, 2n i 3r de la ESO en un únic arxiu.
              </p>
              <Button className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Descarregar PDF (15 MB)
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Solucions</CardTitle>
              <CardDescription>Programes i solucions de les pràctiques</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 mb-4">
                Carpeta comprimida amb els programes EV3 i les solucions de totes les pràctiques.
              </p>
              <Button className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Descarregar ZIP (8 MB)
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="container text-center text-slate-600">
          <p>Robòtica LEGO EV3 - Pràctiques per a l'ESO | Dissenyat per a l'educació</p>
          <p className="text-sm mt-2">Tots els drets reservats © 2026</p>
        </div>
      </footer>
    </div>
  );
}
