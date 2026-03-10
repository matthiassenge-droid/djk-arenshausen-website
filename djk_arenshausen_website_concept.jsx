import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Users,
  Trophy,
  Heart,
  Flag,
  Shirt,
  ChevronRight,
  Timer,
  Shield,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const footballTeams = [
  "1. Mannschaft",
  "2. Mannschaft",
  "Alte Herren",
  "A-Junioren",
  "B-Junioren",
  "D1-Junioren",
  "D2-Junioren",
  "E1-Junioren",
  "E2-Junioren",
  "F1-Junioren",
  "F2-Junioren",
  "G-Junioren",
];

const highlights = [
  {
    icon: Users,
    title: "Starke Jugendarbeit",
    text: "Mehr als 120 aktive Kinder im Fußballbereich machen die DJK zu einem prägenden Nachwuchsförderer der Region.",
  },
  {
    icon: Heart,
    title: "Verein mit Haltung",
    text: "Sport, Zusammenhalt, Ehrenamt und regionale Verwurzelung stehen im Zentrum des Vereinslebens.",
  },
  {
    icon: Trophy,
    title: "Breites Sportangebot",
    text: "Von Herrenfußball über Jugendteams bis Kinderturnen und Drei-Länder-Lauf verbindet der Verein Leistung und Gemeinschaft.",
  },
];

const quickFacts = [
  "Über 250 Mitglieder",
  "Fußball, Kindersport und Laufen",
  "Standort: Kirchgandern / Arenshausen",
  "Trainings- und Vereinszentrum an der Heiligenstädter Straße 36",
];

const board = [
  ["Florian Westerberg", "1. Vorsitzender"],
  ["Reinhard Klingebiel", "2. Vorsitzender"],
  ["Jürgen Multhauf", "Kassenwart"],
  ["Sven Kohlstedt", "Schriftführer"],
  ["Alexander Joswiak", "Jugendwart"],
  ["Sebastian Wolf", "Abteilungsleiter Fußball"],
];

const sponsors = [
  "TEAG Thüringer Energie AG",
  "MLP Financify",
  "Dachdeckerei K.",
  "Industrieanstriche",
  "Gothaer / Riethmüller",
  "Elektrobetrieb Reinhardt",
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl space-y-3">
      <div className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">{eyebrow}</div>
      <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">{title}</h2>
      <p className="text-base leading-7 text-zinc-600 sm:text-lg">{text}</p>
    </div>
  );
}

export default function DJKArenshausenWebsiteConcept() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-lg font-black tracking-tight">DJK SV Arenshausen</div>
            <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Sport. Gemeinschaft. Region.</div>
          </div>
          <nav className="hidden gap-6 text-sm text-zinc-600 md:flex">
            <a href="#verein" className="hover:text-zinc-950">Verein</a>
            <a href="#angebote" className="hover:text-zinc-950">Angebote</a>
            <a href="#fussball" className="hover:text-zinc-950">Fußball</a>
            <a href="#lauf" className="hover:text-zinc-950">Drei-Länder-Lauf</a>
            <a href="#kontakt" className="hover:text-zinc-950">Kontakt</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.16),transparent_28%),radial-gradient(circle_at_left,rgba(24,24,27,0.08),transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
              Offizieller Vereinsauftritt – modern gedacht
            </div>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-zinc-950 sm:text-6xl">
              Der Sportverein für Arenshausen, Kirchgandern und die ganze Region.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              Nachwuchsförderung, Herrenfußball, Kinderturnen und der traditionsreiche Drei-Länder-Lauf – die DJK SV Arenshausen verbindet sportliche Entwicklung mit echter Gemeinschaft.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-2xl px-6">
                <a href="#kontakt">Mitglied werden</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-2xl px-6">
                <a href="#fussball">Teams entdecken</a>
              </Button>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {quickFacts.map((fact) => (
                <div key={fact} className="rounded-2xl border border-zinc-200 bg-white/80 px-4 py-3 text-sm text-zinc-700 shadow-sm">
                  {fact}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative z-10"
          >
            <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-6 text-white shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <div className="text-sm uppercase tracking-[0.2em] text-zinc-400">Im Überblick</div>
                  <div className="mt-1 text-2xl font-bold">Warum diese Seite besser funktioniert</div>
                </div>
                <Shield className="h-8 w-8 text-red-400" />
              </div>
              <div className="space-y-4">
                {[
                  "Klarere Navigation statt verstreuter Unterseiten",
                  "Mehr Kontext zu Verein, Angeboten und Ansprechpartnern",
                  "Bessere Ansprache für Eltern, Kinder, Mitglieder und Sponsoren",
                  "Moderner Aufbau für Smartphone und Desktop",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                    <p className="text-sm leading-6 text-zinc-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="verein" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Der Verein"
          title="Tradition, Ehrenamt und Sport für alle Altersklassen"
          text="Die DJK SV Arenshausen ist ein traditionsreicher Verein mit starker regionaler Verankerung. Der Schwerpunkt liegt auf Jugendförderung, Bewegungsangeboten für Kinder und einem aktiven Vereinsleben, das weit über den Fußball hinausgeht."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-[1.5rem] border-zinc-200 shadow-sm">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">
                    <Icon className="h-6 w-6 text-red-600" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-7 text-zinc-600">{item.text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="angebote" className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Sportangebote"
            title="Mehr als nur Fußball"
            text="Die bestehende Website zeigt bereits: Der Verein steht auf mehreren Säulen. Genau das sollte digital viel sichtbarer werden – mit verständlichen Einstiegen für Familien, Aktive und Unterstützer." 
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card className="rounded-[1.5rem] border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl"><Trophy className="h-5 w-5 text-red-600" /> Fußball</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-zinc-600">
                <p>Jugend- und Herrenfußball bilden das sportliche Herzstück des Vereins – mit vielen Teams und starker Nachwuchsorientierung.</p>
                <a href="#fussball" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">Mehr erfahren <ChevronRight className="h-4 w-4" /></a>
              </CardContent>
            </Card>

            <Card className="rounded-[1.5rem] border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl"><Heart className="h-5 w-5 text-red-600" /> Kindersport</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-zinc-600">
                <p>Kinderturnen für 3 bis 6 Jahre schafft frühe Bewegungsfreude und ergänzt die Vereinsarbeit für die jüngsten Mitglieder.</p>
                <a href="#kindersport" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">Zum Angebot <ChevronRight className="h-4 w-4" /></a>
              </CardContent>
            </Card>

            <Card className="rounded-[1.5rem] border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl"><Flag className="h-5 w-5 text-red-600" /> Drei-Länder-Lauf</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-zinc-600">
                <p>Ein identitätsstiftendes Laufevent mit regionaler Geschichte – sportlich und symbolisch eng mit dem Zusammenwachsen der Region verbunden.</p>
                <a href="#lauf" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">Zur Geschichte <ChevronRight className="h-4 w-4" /></a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="fussball" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Fußball"
              title="Viele Teams, klare Struktur, starke Nachwuchsarbeit"
              text="Die aktuelle Fußballseite enthält wertvolle Inhalte, aber sie verteilt Informationen zu stark auf Einzelseiten. Ein moderner Auftritt sollte Teams, Einstiegsinfos und Kontaktpunkte viel direkter sichtbar machen."
            />
            <div className="mt-8 rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Beispiel: 1. Mannschaft</div>
              <h3 className="text-2xl font-bold">Training & Ansprechpartner</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950"><Timer className="h-4 w-4 text-red-600" /> Trainingszeiten</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">Dienstag und Donnerstag ab 18:30 Uhr</p>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950"><Users className="h-4 w-4 text-red-600" /> Trainerteam</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">Mario Lamcik und Alexander Joswiak</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {footballTeams.map((team) => (
              <div key={team} className="group rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-2 inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-red-700">Team</div>
                    <h3 className="text-lg font-bold text-zinc-950">{team}</h3>
                  </div>
                  <Shirt className="h-5 w-5 text-zinc-400 transition-colors group-hover:text-red-600" />
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Eigene Teamseite mit Trainingszeiten, Ansprechpartnern, News und Bildern sinnvoll ergänzen.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kindersport" className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">Kindersport</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Bewegung früh fördern – verständlich erklärt für Eltern</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              Das Kinderturnen richtet sich an Kinder von 3 bis 6 Jahren. Es wird ehrenamtlich geleitet und soll Freude an Bewegung vermitteln – ein zentraler Punkt, der auf der neuen Website deutlich sichtbarer sein sollte.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="space-y-4 text-sm leading-7 text-zinc-200">
              <p><span className="font-semibold text-white">Leitung:</span> Anne Drost und Theresa Müller</p>
              <p><span className="font-semibold text-white">Zielgruppe:</span> Kinder im Alter von 3 bis 6 Jahren</p>
              <p><span className="font-semibold text-white">Mehrwert:</span> Motorik, Koordination, Selbstvertrauen und Spaß an gemeinsamer Bewegung</p>
              <p><span className="font-semibold text-white">Wichtig für die Website:</span> Eltern brauchen auf einen Blick Alter, Zeiten, Ort, Ansprechpartner und Hinweise zum Schnuppern.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="lauf" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Drei-Länder-Lauf"
          title="Ein Event mit Geschichte und regionaler Identität"
          text="Der Drei-Länder-Lauf ist weit mehr als ein Termin im Kalender. Seine Entstehung nach der Grenzöffnung und die symbolische Verbindung von Thüringen, Niedersachsen und Hessen machen ihn zu einem echten Alleinstellungsmerkmal des Vereins."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="rounded-[1.75rem] border-zinc-200 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <div className="space-y-4 text-zinc-600">
                <p>Die Idee entstand aus frühen sportlichen Kontakten zwischen Groß Schneen und Arenshausen kurz nach der Grenzöffnung. Der Lauf sollte Brücken schlagen und das Zusammenwachsen der Region sichtbar machen.</p>
                <p>Seit dem ersten Lauf 1990 hat sich das Format erweitert – mit mehreren Distanzen, Kinderläufen und einer festen Verankerung im regionalen Laufkalender.</p>
                <p>Genau solche Geschichten fehlen auf vielen Vereinsseiten oder gehen unter. Dabei erzeugen sie Identität, Vertrauen und Wiedererkennung.</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {[
              "1,2 km Lauf",
              "2 km Lauf",
              "5 km Lauf",
              "13 km Lauf",
            ].map((distance) => (
              <div key={distance} className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-5">
                <div className="font-semibold text-zinc-950">{distance}</div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">Eigene Kurzbeschreibung, Startinfos und Streckenhinweise strukturiert darstellen.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Vorstand & Partner"
                title="Transparenz schafft Vertrauen"
                text="Ein moderner Vereinsauftritt muss zeigen, wer Verantwortung trägt und wer den Verein unterstützt. Das wirkt nach innen und außen professioneller als reine Namenslisten ohne Kontext."
              />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="rounded-[1.75rem] border-zinc-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Vorstand</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {board.map(([name, role]) => (
                    <div key={name} className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-3 last:border-0 last:pb-0">
                      <div>
                        <div className="font-semibold text-zinc-950">{name}</div>
                        <div className="text-sm text-zinc-600">{role}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-[1.75rem] border-zinc-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Partner & Sponsoren</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {sponsors.map((sponsor) => (
                    <div key={sponsor} className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-700">
                      {sponsor}
                    </div>
                  ))}
                  <div className="pt-2 text-sm leading-6 text-zinc-600">
                    Ein Sponsorenbereich sollte nicht nur Logos zeigen, sondern Nutzen, Reichweite und Kontaktoptionen klar erklären.
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Kontakt"
              title="Einfach erreichbar – für Mitglieder, Eltern und Sponsoren"
              text="Die neue Seite sollte konkrete Einstiege für typische Anliegen bieten: Mitglied werden, Probetraining anfragen, Sponsoring besprechen oder allgemeine Fragen stellen."
            />
          </div>

          <Card className="rounded-[2rem] border-zinc-200 shadow-sm">
            <CardContent className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
              <div className="space-y-5">
                <div className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-red-600" />
                  <div>
                    <div className="font-semibold text-zinc-950">Adresse</div>
                    <div className="text-sm leading-6 text-zinc-600">Heiligenstädter Straße 36<br />37318 Kirchgandern</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Mail className="mt-1 h-5 w-5 text-red-600" />
                  <div>
                    <div className="font-semibold text-zinc-950">E-Mail</div>
                    <div className="text-sm leading-6 text-zinc-600">djkarenshausen@gmx.de</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="mt-1 h-5 w-5 text-red-600" />
                  <div>
                    <div className="font-semibold text-zinc-950">Ansprechpartner</div>
                    <div className="text-sm leading-6 text-zinc-600">Vorstandsvorsitzender Florian Westerberg</div>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] bg-zinc-50 p-5">
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Empfohlene nächste Ausbaustufe</div>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-700">
                  <li>• Aktuelle News und Spieltagsinfos auf die Startseite</li>
                  <li>• Eigene Eltern-Seite für Jugendfußball</li>
                  <li>• Online-Mitgliedsanfrage statt nur PDF</li>
                  <li>• Bildergalerien und Sponsorenlogos sauber integriert</li>
                </ul>
                <Button className="mt-6 rounded-2xl">Website weiter ausbauen</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-zinc-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>Konzeptstudie für einen modernen Webauftritt der DJK SV Arenshausen</div>
          <div>Struktur: Start · Verein · Angebote · Fußball · Lauf · Kontakt</div>
        </div>
      </footer>
    </div>
  );
}
