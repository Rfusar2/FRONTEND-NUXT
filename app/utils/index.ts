export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function randomFrom<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]!
}

export function formattedDate (date: Date){
    return new Intl.DateTimeFormat('it-IT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date)
}

export function formattedAmount(amount: number){
    return new Intl.NumberFormat('it-IT', {style: 'currency',currency: 'EUR'}).format(amount)
}
