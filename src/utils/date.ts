export const formatTime = (dateString: string) => {
  const date = new Date(dateString)
  const tanggal = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
  const jam = date.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  return `${tanggal} ${jam}`
}
