import { SubjectSlug, GradeTier } from "@/types";

const questions: Partial<Record<SubjectSlug, Partial<Record<GradeTier, string[]>>>> = {
  matematika: {
    lower: [
      "Pomagaj mi pri seštevanju!",
      "Razloži mi poštevanko",
      "Kaj je trikotnik?",
    ],
    middle: [
      "Ne razumem ulomkov, pomozi!",
      "Kako izračunam ploščino?",
      "Daj mi besedilno nalogo",
    ],
    upper: [
      "Pomagaj mi rešiti enačbo",
      "Razloži mi procente",
      "Ne razumem funkcij",
    ],
  },
  slovenscina: {
    lower: [
      "Pomagaj mi napisati zgodbico",
      "Kaj so samoglasniki?",
      "Kdaj pišem veliko začetnico?",
    ],
    middle: [
      "Razloži mi besedne vrste",
      "Pomagaj mi napisati opis",
      "Preveri moj sestavek",
    ],
    upper: [
      "Pomagaj mi analizirati pesem",
      "Razloži mi stavčne člene",
      "Kako napišem esej?",
    ],
  },
  anglescina: {
    lower: [
      "Nauči me pozdrave v angleščini",
      "Kako se rečejo barve?",
      "Povej mi številke do 20",
    ],
    middle: [
      "Razloži mi present simple",
      "Kako tvorim vprašanja?",
      "Daj mi vajo za besedišče",
    ],
    upper: [
      "Razloži mi past perfect",
      "Pomagaj mi pisati esej",
      "Daj mi vajo za nepravilne glagole",
    ],
  },
  "spoznavanje-okolja": {
    lower: [
      "Povej mi o živalih v gozdu",
      "Zakaj sneži pozimi?",
      "Kako rastline rastejo?",
    ],
  },
  druzba: {
    middle: [
      "Povej mi o Sloveniji",
      "Kaj je občina?",
      "Kakšne pravice imam?",
    ],
  },
  "naravoslovje-in-tehnika": {
    middle: [
      "Kaj se zgodi ko vodo segrejemo?",
      "Kako naredim električni krog?",
      "Razloži mi fotosintezo",
    ],
  },
  gospodinjstvo: {
    middle: [
      "Kaj je zdrava prehrana?",
      "Kako se varno obnašam v kuhinji?",
      "Katere vitamine potrebujem?",
    ],
  },
  zgodovina: {
    middle: [
      "Povej mi o starih Rimljanih",
      "Kako so živeli v srednjem veku?",
      "Kdo so bili naši predniki?",
    ],
    upper: [
      "Razloži mi industrijsko revolucijo",
      "Zakaj se je začela 1. svetovna vojna?",
      "Kako je nastala Slovenija?",
    ],
  },
  geografija: {
    middle: [
      "Katere pokrajine ima Slovenija?",
      "Povej mi o celinah",
      "Kako nastanejo gore?",
    ],
    upper: [
      "Razloži mi podnebne spremembe",
      "Povej mi o državah EU",
      "Kaj so naravne nesreče?",
    ],
  },
  biologija: {
    upper: [
      "Razloži mi zgradbo celice",
      "Kako deluje fotosinteza?",
      "Povej mi o ekosistemih",
    ],
  },
  kemija: {
    upper: [
      "Razloži mi periodni sistem",
      "Kako uravnotežim enačbo?",
      "Kaj so kisline in baze?",
    ],
  },
  fizika: {
    upper: [
      "Razloži mi Newtonove zakone",
      "Kako deluje električni tok?",
      "Kaj je Ohmov zakon?",
    ],
  },
  "likovna-umetnost": {
    lower: [
      "Katere so osnovne barve?",
      "Nauči me risati",
      "Kaj je kolaž?",
    ],
    middle: [
      "Kaj so tople in hladne barve?",
      "Povej mi o slovenskem umetniku",
      "Kako naredim grafiko?",
    ],
    upper: [
      "Razloži mi impresionizem",
      "Kako analiziram umetniško sliko?",
      "Povej mi o sodobni umetnosti",
    ],
  },
  "glasbena-umetnost": {
    lower: [
      "Katere instrumente poznaš?",
      "Nauči me o ritmu",
      "Povej mi o pesmici",
    ],
    middle: [
      "Razloži mi note",
      "Kakšne vrste instrumentov so?",
      "Povej mi o Mozartu",
    ],
    upper: [
      "Razloži mi glasbena obdobja",
      "Kdo je bil Jacobus Gallus?",
      "Povej mi o slovenski glasbi",
    ],
  },
};

export function getSuggestedQuestions(
  subject: SubjectSlug,
  tier: GradeTier
): string[] {
  return questions[subject]?.[tier] ?? [];
}
