export const getLogoUrl = (
  logoUrl: string | null | undefined
): string | undefined => {
  if (!logoUrl) return undefined
  return `${import.meta.env.VITE_BACKEND_FILE_URL}${logoUrl}`
}
