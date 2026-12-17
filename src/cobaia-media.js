// cobaia da esteira: sera descartada
export function media(notas) {
  let soma = 0
  for (const n of notas) soma += n
  return soma / notas.length
}
