export type ValuationInput = {
  marketValue: number
  conditionFactor: number
  ltvMin: number
  ltvMax: number
}

export function calculateValuation(input: ValuationInput) {
  const adjusted = Math.round(input.marketValue * input.conditionFactor)
  return {
    marketValue: adjusted,
    loanMin: Math.round(adjusted * input.ltvMin),
    loanMax: Math.round(adjusted * input.ltvMax)
  }
}
