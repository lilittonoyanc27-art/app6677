/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReflexiveVerb } from './types';

export const GRAMMAR_INTRODUCTION_AR = {
  title: "Իսպաներենի Անդրադարձ Բայեր (Verbos Reflexivos)",
  intro: "Անդրադարձ բայերն այն բայերն են, որոնց կատարած գործողությունն անդրադառնում է հենց գործողությունը կատարողի (ենթակայի) վրա: Հայերենում սրանք հիմնականում համապատասխանում են «-վել» կրավորական/անդրադարձ վերջավորությամբ բայերին կամ «ինքն իրեն» իմաստին:",
  keyPoints: [
    {
      title: "Անորոշ ձև (Infinitivo)",
      text: "Անդրադարձ բայերի անորոշ ձևը վերջանում է -se-ով։ Օրինակ՝ lavar (լվանալ) դառնում է lavarse (լվացվել)։"
    },
    {
      title: "Անդրադարձ դերանուններ (Pronombres Reflexivos)",
      text: "Խոնարհելիս բայի առջևից ավելանում են համապատասխան դերանունները՝ me, te, se, nos, os, se։"
    },
    {
      title: "Դիրքը նախադասության մեջ",
      text: "Դերանունը դրվում է խոնարհված բայից առաջ (օրինակ՝ Yo me lavo), կամ կպչում է անորոշ բայի վերջին (օրինակ՝ Quiero lavarme)։"
    }
  ],
  pronounTable: [
    { person: "yo (ես)", pronoun: "me", example: "me lavo (լվացվում եմ)" },
    { person: "tú (դու)", pronoun: "te", example: "te lavas (լվացվում ես)" },
    { person: "él/ella/usted (նա, Դուք)", pronoun: "se", example: "se lava (լվացվում է)" },
    { person: "nosotros (մենք)", pronoun: "nos", example: "nos lavamos (լվացվում ենք)" },
    { person: "vosotros (դուք)", pronoun: "os", example: "os laváis (լվացվում եք)" },
    { person: "ellos/ellas/ustedes (նրանք, Դուք)", pronoun: "se", example: "se lavan (լվացվում են)" }
  ]
};

export const REFLEXIVE_VERBS_DATA: ReflexiveVerb[] = [
  {
    id: "lavarse",
    infinitive: "lavarse",
    rootVerb: "lavar",
    reflexiveVerb: "lavarse",
    meaningRootAr: "լվանալ (օրինակ՝ ափսեները)",
    meaningReflexiveAr: "լվացվել (ինքն իրեն լվանալ)",
    explanationAr: "«Lavar» նշանակում է ինչ-որ բան լվանալ։ Երբ ավելացնում ենք «se»՝ դառնում է «lavarse», այսինքն՝ լվացվել (սեփական մարմինը լվանալ)։",
    exampleEs: "Yo me lavo las manos antes de comer.",
    exampleAr: "Ուտելուց առաջ ես լվանում եմ ձեռքերս (լվացվում եմ)։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me lavo", armenian: "լվացվում եմ" },
      { pronoun: "tú", reflexive: "te", spanish: "te lavas", armenian: "լվացվում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se lava", armenian: "լվացվում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos lavamos", armenian: "լվացվում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os laváis", armenian: "լվացվում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se lavan", armenian: "լվացվում են" }
    ]
  },
  {
    id: "vestirse",
    infinitive: "vestirse",
    rootVerb: "vestir",
    reflexiveVerb: "vestirse",
    meaningRootAr: "հագցնել",
    meaningReflexiveAr: "հագնվել",
    explanationAr: "«Vestir» նշանակում է մեկ ուրիշին հագցնել (օրինակ՝ երեխային)։ Անդրադարձ ձևը՝ «vestirse», նշանակում է ինքնուրույն հագնվել։ Ուշադրություն՝ սա արմատական հնչյունափոխությամբ բայ է (e -> i)։",
    exampleEs: "Ella se viste muy elegante para la fiesta.",
    exampleAr: "Նա շատ էլեգանտ է հագնվում տոնախմբության համար։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me visto", armenian: "հագնվում եմ" },
      { pronoun: "tú", reflexive: "te", spanish: "te vistes", armenian: "հագնվում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se viste", armenian: "հագնվում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos vestimos", armenian: "հագնվում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os vestís", armenian: "հագնվում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se visten", armenian: "հագնվում են" }
    ]
  },
  {
    id: "ducharse",
    infinitive: "ducharse",
    rootVerb: "duchar",
    reflexiveVerb: "ducharse",
    meaningRootAr: "ջրցանել",
    meaningReflexiveAr: "լոգանք ընդունել (լողանալ)",
    explanationAr: "«Duchar» նշանակում է ցնցուղով ջրել։ «Ducharse» նշանակում է սեփական անձով լոգանք ընդունել։ Շատ տարածված բայ է առօրյա կյանքում։",
    exampleEs: "Nosotros nos duchamos con agua fría por la mañana.",
    exampleAr: "Մենք առավոտյան լողանում ենք սառը ջրով։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me ducho", armenian: "լողանում եմ" },
      { pronoun: "tú", reflexive: "te", spanish: "te duchas", armenian: "լողանում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se ducha", armenian: "լողանում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos duchamos", armenian: "լողանում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os ducháis", armenian: "լողանում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se duchan", armenian: "լողանում են" }
    ]
  },
  {
    id: "llamarse",
    infinitive: "llamarse",
    rootVerb: "llamar",
    reflexiveVerb: "llamarse",
    meaningRootAr: "կանչել",
    meaningReflexiveAr: "անվանվել (կոչվել)",
    explanationAr: "«Llamar» նշանակում է կանչել կամ հեռախոսով զանգել։ Իսկ «llamarse»-ն անդրադարձ է՝ բառացի «ինքն իրեն կանչել», որն օգտագործվում է անունն ասելու համար: «Մարիա եմ կոչվում» = «Me llamo María»։",
    exampleEs: "¿Cómo te llamas tú?",
    exampleAr: "Ինչպե՞ս է քո անունը (ինչպե՞ս ես կոչվում դու)։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me llamo", armenian: "կոչվում եմ" },
      { pronoun: "tú", reflexive: "te", spanish: "te llamas", armenian: "կոչվում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se llama", armenian: "կոչվում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos llamamos", armenian: "կոչվում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os llamáis", armenian: "կոչվում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se llaman", armenian: "կոչվում են" }
    ]
  },
  {
    id: "despertarse",
    infinitive: "despertarse",
    rootVerb: "despertar",
    reflexiveVerb: "despertarse",
    meaningRootAr: "արթնացնել",
    meaningReflexiveAr: "արթնանալ",
    explanationAr: "«Despertar» նշանակում է մեկ ուրիշին արթնացնել։ «Despertarse» նշանակում է ինքնուրույն քնից արթնանալ։ Բայը ենթարկվում է արմատական հնչյունափոխության (e -> ie)։",
    exampleEs: "Siempre me despierto a las siete de la mañana.",
    exampleAr: "Ես միշտ արթնանում եմ առավոտյան ժամը յոթին։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me despierto", armenian: "արթնանում եմ" },
      { pronoun: "tú", reflexive: "te", spanish: "te despiertas", armenian: "արթնանում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se despierta", armenian: "արթնանում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos despertamos", armenian: "արթնանում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os despertáis", armenian: "արթնանում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se despiertan", armenian: "արթնանում են" }
    ]
  },
  {
    id: "irse",
    infinitive: "irse",
    rootVerb: "ir",
    reflexiveVerb: "irse",
    meaningRootAr: "գնալ",
    meaningReflexiveAr: "հեռանալ (այստեղից գնալ)",
    explanationAr: "«Ir» նշանակում է պարզապես գնալ դեպի ինչ-որ տեղ։ «Irse» նշանակում է հեռանալ, լքել տվյալ վայրը։ Խոնարհումը լրիվ անկանոն է, քանի որ «ir» բայը ինքնին անկանոն է։",
    exampleEs: "¡Me voy! Ya es muy tarde.",
    exampleAr: "Ես գնացի (հեռանում եմ)։ Արդեն շատ ուշ է։",
    conjugations: [
      { pronoun: "yo", reflexive: "me", spanish: "me voy", armenian: "հեռանում եմ (գնում եմ)" },
      { pronoun: "tú", reflexive: "te", spanish: "te vas", armenian: "հեռանում ես" },
      { pronoun: "él/ella/usted", reflexive: "se", spanish: "se va", armenian: "հեռանում է" },
      { pronoun: "nosotros", reflexive: "nos", spanish: "nos vamos", armenian: "հեռանում ենք" },
      { pronoun: "vosotros", reflexive: "os", spanish: "os vais", armenian: "հեռանում եք" },
      { pronoun: "ellos/ellas/ustedes", reflexive: "se", spanish: "se van", armenian: "հեռանում են" }
    ]
  }
];
