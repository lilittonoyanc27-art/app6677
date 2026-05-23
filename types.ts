/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Conjugation {
  pronoun: string; // yo, tú, él/ella, nosotros, vosotros, ellos/ellas
  reflexive: string; // me, te, se, nos, os, se
  spanish: string; // e.g. "me lavo"
  armenian: string; // e.g. "լվացվում եմ"
}

export interface ReflexiveVerb {
  id: string;
  infinitive: string; // e.g., "lavarse"
  rootVerb: string; // e.g., "lavar" (to wash)
  reflexiveVerb: string; // e.g., "lavarse" (to wash oneself)
  meaningRootAr: string; // Armenian meaning of root
  meaningReflexiveAr: string; // Armenian meaning of reflexive
  explanationAr: string; // Armenian grammar note
  conjugations: Conjugation[];
  exampleEs: string;
  exampleAr: string;
}

export interface QuedarQuestion {
  id: string;
  sentence: string; // e.g., "Ayer yo me _______ en casa de mi amigo."
  options: string[]; // e.g., ["quedé", "quedó", "quedé yo", "quedó yo"]
  correctIndex: number;
  type: 'quedar' | 'quedarse';
  meaningCategory: 'meeting' | 'staying' | 'clothing_fit' | 'left_over' | 'state_change';
  translationAr: string; // Armenian translation
  explanationAr: string; // Explanation of why this is quedar / quedarse in Armenian
}

export interface LoteriaCard {
  id: string;
  spanishText: string; // e.g., "vestirse"
  armenianText: string; // e.g., "հագնվել"
  imageType: 'taco' | 'cactus' | 'sombrero' | 'guitar' | 'pinata' | 'sun' | 'maracas' | 'chili' | 'calavera' | 'pyramid';
  pronounMatch: string; // yo, se, nos, etc.
}

export type ErnestoMood = 'welcome' | 'happy' | 'sad' | 'thinking' | 'victory';
