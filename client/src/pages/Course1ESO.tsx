import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Download, BookOpen } from "lucide-react";
import { Link } from "wouter";

export default function Course1ESO() {
  const practices = [
    {
      num: "1.1",
      title: "Primer Motor - Moviment Bàsic",
      block: "Programació Seqüencial",
      difficulty: "Fàcil",
      objectives: ["Identificar components del kit EV3", "Connectar motor gran", "Programa de moviment simple"],
      evaluation: "Muntatge correcte i moviment en ambdues direccions"
    },
    {
      num: "1.2",
      title: "Dos Motors - Robot Bàsic",
      block: "Programació Seqüencial",
      difficulty: "Fàcil",
      objectives: ["Muntar xassís amb dos motors", "Avançar, retrocedir, girar"],
      evaluation: "Robot es mou en línia recta i gira correctament"
    },
    {
      num: "1.3",
      title: "Sensor de Tacte - Primer Sensor",
      block: "Sensors Bàsics",
      difficulty: "Mitjana",
      objectives: ["Connectar sensor de tacte", "Detectar premuda", "Reaccionar a estímul"],
      evaluation: "Robot detecta i reacciona al sensor de tacte"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Enrere
            </Button>
          </Link>
          <h1 className="text-xl font-bold text-slate-900" style={{ fontFamily: "'Merriweather', serif" }}>1r ESO - Fonaments</h1>
          <div className="w-20"></div>
        </div>
      </header>

      {/* Hero */}
      <section className="container py-12">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Merriweather', serif" }}>1r d'ESO - Fonaments de Robòtica</h2>
          <p className="text-blue-100">30 pràctiques progressives per aprendre els fonaments de la robòtica LEGO EV3</p>
        </div>
      </section>

      {/* Practices Grid */}
      <section className="container py-12">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Merriweather', serif" }}>Pràctiques Disponibles</h3>
          <p className="text-slate-600">Selecciona una pràctica per veure els detalls complets</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {practices.map((practice) => (
            <Card key={practice.num} className="border-slate-200 hover:shadow-lg transition">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <CardTitle className="text-lg">Pràctica {practice.num}</CardTitle>
                    <CardDescription className="text-base font-semibold text-slate-900">
                      {practice.title}
                    </CardDescription>
                  </div>
                  <Badge variant={practice.difficulty === "Fàcil" ? "default" : "secondary"}>
                    {practice.difficulty}
                  </Badge>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold">Bloc:</span> {practice.block}
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="font-semibold text-slate-900 mb-2">Objectius d'Aprenentatge:</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {practice.objectives.map((obj, idx) => (
                      <li key={idx}>• {obj}</li>
                    ))}
                  </ul>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold text-slate-900 mb-2">Avaluació:</h4>
                  <p className="text-sm text-slate-600">{practice.evaluation}</p>
                </div>
                <Button className="w-full" variant="outline">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Veure Pràctica Completa
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Download Section */}
      <section className="container py-12 bg-white/50 rounded-2xl my-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: "'Merriweather', serif" }}>Descarregar Materials</h3>
          <p className="text-slate-600">Tots els documents i solucions de 1r ESO</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Button size="lg" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Pràctiques PDF
          </Button>
          <Button size="lg" variant="outline" className="w-full">
            <Download className="w-4 h-4 mr-2" />
            Solucions ZIP
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8 mt-12">
        <div className="container text-center text-slate-600">
          <p>1r d'ESO - Robòtica LEGO EV3</p>
        </div>
      </footer>
    </div>
  );
}
