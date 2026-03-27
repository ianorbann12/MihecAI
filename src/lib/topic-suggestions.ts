import { CurriculumTopic } from "./curriculum";
import { topicSuggestionsMap } from "./topic-suggestions-data";
import { SubjectSlug, Grade } from "@/types";

function lookupKey(subject: SubjectSlug, grade: Grade, slug: string): string {
  return `${subject}/${grade}/${slug}`;
}

/**
 * Generira placeholder za vnosno polje pri vajah.
 */
export function getTopicVajePlaceholder(
  topic: CurriculumTopic,
  subject?: SubjectSlug,
  grade?: Grade
): string {
  if (subject && grade) {
    const data = topicSuggestionsMap[lookupKey(subject, grade, topic.slug)];
    if (data) return data.placeholder;
  }

  // Fallback — generično, a slovnično pravilno
  return `Opiši, kaj ti dela težave pri temi ${topic.name.toLowerCase()}...`;
}

/**
 * Vrne predloge za razlago na podlagi teme.
 */
export function getTopicRazlagaSuggestions(
  topic: CurriculumTopic,
  subject?: SubjectSlug,
  grade?: Grade
): string[] {
  if (topic.razlagaSuggestions) return topic.razlagaSuggestions;

  if (subject && grade) {
    const data = topicSuggestionsMap[lookupKey(subject, grade, topic.slug)];
    if (data) return data.razlaga;
  }

  // Fallback — preprosti, slovnično varni stavki
  return [
    `Kaj je ${topic.name.toLowerCase()}?`,
    `Razloži mi to temo`,
    `Pokaži mi primer`,
  ];
}

/**
 * Vrne predloge za vaje na podlagi teme.
 */
export function getTopicVajeSuggestions(
  topic: CurriculumTopic,
  subject?: SubjectSlug,
  grade?: Grade
): string[] {
  if (topic.vajeSuggestions) return topic.vajeSuggestions;

  if (subject && grade) {
    const data = topicSuggestionsMap[lookupKey(subject, grade, topic.slug)];
    if (data) return data.vaje;
  }

  // Fallback — preprosti, slovnično varni stavki
  return [
    `${topic.name} mi dela težave`,
    `Potrebujem vaje za osnove`,
    `Zahtevnejše naloge`,
  ];
}
