let names: string[] = ["Ada", "Bola", "Chidi"]
let scores: number[] = [78, 90, 55, 88]

function formatId(id: string | number): string {
  return id.toString()
}

console.log(formatId(42))
console.log(formatId("abc"))
console.log(names, scores)
