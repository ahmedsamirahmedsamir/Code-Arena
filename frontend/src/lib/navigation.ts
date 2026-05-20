export const routes = {
  home: '/',
  phase: (phaseSlug: string) => `/phase/${phaseSlug}`,
  topic: (phaseSlug: string, topicSlug: string) => `/phase/${phaseSlug}/${topicSlug}`,
  problem: (phaseSlug: string, topicSlug: string, problemSlug: string) =>
    `/phase/${phaseSlug}/${topicSlug}/${problemSlug}`,
}
