// Lista de presentes usada pelo checkout (Mercado Pago).
// A ORDEM é o índice do botão no convite (/api/checkout?i=N) e precisa
// bater com a lista PRESENTES do index.html do convite
// (convites-gl/brenna-junior-050627). Preço em REAIS.
// O valor cobrado vem SEMPRE daqui (servidor), nunca do navegador.
export const PRESENTES = [
  { titulo: "Passagens aéreas", preco: 300.0 },                    // 0
  { titulo: "Aparelho de jantar", preco: 250.0 },                  // 1
  { titulo: "Roupa de cama nova", preco: 150.0 },                  // 2
  { titulo: "Noite de tango em Buenos Aires", preco: 200.0 },      // 3
  { titulo: "Almoço romântico na lua de mel", preco: 250.0 },      // 4
  { titulo: "Aluguel de carro para a lua de mel", preco: 350.0 },  // 5
  { titulo: "Jogo de toalhas", preco: 150.0 },                     // 6
  { titulo: "Cervejeira Frost Free 82 l Midea", preco: 1600.0 },   // 7
  { titulo: "Kit 4 toalhas de rosto", preco: 77.59 },              // 8
  { titulo: "Kit 18 potes herméticos", preco: 180.0 },             // 9
  { titulo: "Kit tábua de frios", preco: 123.4 },                  // 10
  { titulo: "Fritadeira Air Fryer Forno", preco: 479.99 },         // 11
  { titulo: "Jogo de panelas Tramontina", preco: 323.29 },         // 12
  { titulo: "Cartão Pix de R$ 200", preco: 200.0 },                // 13
  { titulo: "Cartão Pix de R$ 300", preco: 300.0 },                // 14
  { titulo: "Cartão Pix de R$ 400", preco: 400.0 },                // 15
];
