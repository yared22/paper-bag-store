export const useJsonLd = (schema: Record<string, unknown>) => {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        textContent: schema
      }
    ]
  })
}
