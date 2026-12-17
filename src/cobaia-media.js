// cobaia da esteira: sera descartada
export function media(notas) {
  if (notas.length === 0) return 0
  let soma = 0
  for (const n of notas) soma += n
  return soma / notas.length
}
