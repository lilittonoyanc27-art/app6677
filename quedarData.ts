/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuedarQuestion } from './types';

export const QUEDAR_INTRODUCTION_AR = {
  title: "Quedar vs Quedarse. Ո՞րն ընտրել։",
  description: "«Quedar» բայը իսպաներենում ունի երկու հիմնական ձև՝ պարզ (Quedar) և անդրադարձ (Quedarse)։ Դրանց իմաստները լիովին տարբեր են։ Այս բացատրությունը կօգնի քեզ հասկանալ տարբերությունը։",
  quedarPoints: [
    {
      usage: "Հանդիպում / ժամադրություն պայմանավորվել",
      example: "Hoy quedo con Carlos a las seis.",
      translation: "Այսօր ես պայմանավորվում եմ հանդիպել Կառլոսի հետ ժամը վեցին։"
    },
    {
      usage: "Գտնվելու վայր (տարածություն)",
      example: "La estación queda a tres cuadras.",
      translation: "Կայարանը գտնվում է երեք թաղամաս այն կողմ։"
    },
    {
      usage: "Հագուստի սազելը / չափսը",
      example: "Esos pantalones te quedan muy bien.",
      translation: "Այդ տաբատը քեզ շատ լավ է սազում։"
    },
    {
      usage: "Ինչ-որ բանից ավելանալը / մնալը",
      example: "Solo nos queda una rebanada de pastel.",
      translation: "Մեզ մնացել է միայն տորթի մեկ կտոր։"
    }
  ],
  quedarsePoints: [
    {
      usage: "Մնալ ինչ-որ վայրում (չհեռանալ)",
      example: "Me quedo en el hotel esta noche.",
      translation: "Այսօր գիշեր ես մնում եմ հյուրանոցում (չեմ գնում)։"
    },
    {
      usage: "Իրենով անել / պահել / վերցնել",
      example: "Me quedo con este sombrero mexicano.",
      translation: "Ես վերցնում եմ (ինձ եմ պահում) այս մեքսիկական սոմբրերոն։"
    },
    {
      usage: "Իրավիճակի / կարգավիճակի փոփոխություն",
      example: "Él se queda muy sorprendido con la fiesta.",
      translation: "Նա շատ զարմացած է մնում տոնախմբությունից։"
    }
  ]
};

export const QUEDAR_QUESTIONS: QuedarQuestion[] = [
  {
    id: "q1",
    sentence: "Hoy no voy a salir. Yo me ________ en casa de mi abuela.",
    options: ["quedo", "quedo me", "quedas", "quedo nos"],
    correctIndex: 0,
    type: "quedarse",
    meaningCategory: "staying",
    translationAr: "Այսօր ես դուրս չեմ գալու: Ես մնում եմ տատիկիս տանը:",
    explanationAr: "Այստեղ օգտագործվում է «quedarse» (անձամբ մնալ ինչ-որ տեղում)։ Yo-ի դեպքում անդրադարձ դերանունը «me» է, որը գրվում է բայից առաջ (me quedo)։"
  },
  {
    id: "q2",
    sentence: "Juan y yo ________ con Carlos a las 5:00 de la tarde en la plaza.",
    options: ["quedamos", "nos quedamos", "quedamos nos", "quedan"],
    correctIndex: 0,
    type: "quedar",
    meaningCategory: "meeting",
    translationAr: "Խուանն ու ես պայմանավորվում ենք հանդիպել Կառլոսի հետ ժամը 5-ին հրապարակում։",
    explanationAr: "Հանդիպում / ժամադրություն պայմանավորվելու համար օգտագործում ենք պարզ բայը՝ «quedar»: Nosotros դեպքում (Juan y yo) այն դառնում է «quedamos»՝ ներկա ժամանակում, առանց անդրադարձ դերանվան։"
  },
  {
    id: "q3",
    sentence: "Señor Ernesto, ¿este sombrero verde me ________ bien?",
    options: ["queda", "quedo", "quedarse", "quedo se"],
    correctIndex: 0,
    type: "quedar",
    meaningCategory: "clothing_fit",
    translationAr: "Պարոն Էռնեստո, այս կանաչ սոմբրերոն ինձ լա՞վ է սազում։",
    explanationAr: "Հագուստի, գլխարկի կամ կոշիկի սազելու / չափսի մասին խոսելիս օգտագործում ենք պարզ «quedar» բայը։ Sombrero-ն (եզակի թիվ) «queda» է։ «me queda bien» = «ինձ սազում է»։"
  },
  {
    id: "q4",
    sentence: "Nosotros nos ________ en México un mes más para aprender español.",
    options: ["quedamos", "quedan", "quedamos nos", "quedo"],
    correctIndex: 0,
    type: "quedarse",
    meaningCategory: "staying",
    translationAr: "Մենք մնում ենք Մեքսիկայում ևս մեկ ամիս՝ իսպաներեն սովորելու համար։",
    explanationAr: "Վայրում մնալու համար օգտագործում ենք «quedarse»: Nosotros դեպքում դերանունը «nos» է, իսկ բայը խոնարհվում է՝ «quedamos» (nos quedamos)։"
  },
  {
    id: "q5",
    sentence: "¡No nos ________ más tacos en la mesa! ¡Quiero comer uno!",
    options: ["quedan", "quedamos", "quedan nos", "quedar"],
    correctIndex: 0,
    type: "quedar",
    meaningCategory: "left_over",
    translationAr: "Սեղանին մեզ այլևս տակո չի մնացել։ Ես ուզում եմ մեկը ուտել:",
    explanationAr: "«Մնալ/ավելանալ» իմաստով (left over) օգտագործում ենք պարզ «quedar» բայը։ Քանի որ տակոները հոգնակի թիվ են (tacos), բայը խոնարհվում է հոգնակիով՝ «quedan» (սովորական ներկա ժամանակ)։"
  },
  {
    id: "q6",
    sentence: "Me gusta mucho este sarape mexicano. ¡Me ________ con él!",
    options: ["quedo", "quedas", "quedo con", "quedo me"],
    correctIndex: 0,
    type: "quedarse",
    meaningCategory: "state_change", // keep/purchasing
    translationAr: "Ինձ շատ է դուր գալիս այս մեքսիկական սարապեն (վերնազգեստ)։ Ես այն վերցնում եմ ինձ (ինձ մոտ եմ պահում)։",
    explanationAr: "«Quedarse con algo» նշանակում է ինչ-որ բան պահել քեզ մոտ, վերցնել կամ գնել։ Այստեղ «Me quedo»-ն արդեն ներառում է «me» դերանունը նախադասության սկզբում, ուստի լրացնում ենք «quedo» (իսկ «con él» տրված է)։"
  }
];
