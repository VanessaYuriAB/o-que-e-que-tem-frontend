const todayRecipesDb = [
  // Sopa
  {
    _id: 1,
    title: 'Sopa de Batata-Doce com Couve e Alho-Poró',
    category: 'sopa',
    description:
      'Sopa reconfortante de batata-doce em cubos com alho-poró refogado e folhas de couve.',
    prepTime: 35,
    servings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { _id: 1, name: 'Batata-doce em cubos médios', quantity: '600 g' },
      { _id: 2, name: 'Alho-poró fatiado', quantity: '1 talo grande' },
      { _id: 3, name: 'Couve-manteiga rasgada', quantity: '3 folhas' },
      { _id: 4, name: 'Alho picado', quantity: '2 dentes' },
      { _id: 5, name: 'Caldo de legumes', quantity: '1 litro' },
      { _id: 6, name: 'Azeite e sal', quantity: 'a gosto' },
    ],
    instructions: [
      'Refogue o alho-poró e o alho no azeite até ficarem macios.',
      'Adicione a batata-doce e o caldo de legumes e cozinhe por 18 minutos.',
      'Junte a couve rasgada, cozinhe por mais 4 minutos e ajuste o tempero.',
      'Sirva com pimenta-do-reino moída na hora.',
    ],
  },

  // Creme
  {
    _id: 2,
    title: 'Creme de Brócolis com Queijo Cheddar',
    category: 'creme',
    description:
      'Creme encorpado estilo americano que une brócolis frescos e queijo cheddar derretido.',
    prepTime: 30,
    servings: 4,
    difficulty: 'Fácil',
    ingredients: [
      { _id: 1, name: 'Floretes de brócolis', quantity: '400 g' },
      { _id: 2, name: 'Queijo cheddar ralado', quantity: '150 g' },
      { _id: 3, name: 'Cenoura ralada', quantity: '1/2 unidade' },
      { _id: 4, name: 'Caldo de legumes', quantity: '600 ml' },
      { _id: 5, name: 'Creme de leite', quantity: '150 ml' },
      {
        _id: 6,
        name: 'Manteiga e farinha de trigo',
        quantity: '1 colher de sopa cada',
      },
    ],
    instructions: [
      'Faça um roux derretendo a manteiga e misturando a farinha por 1 minuto.',
      'Adicione o caldo de legumes aos poucos, mexendo até engrossar.',
      'Junte os brócolis picados e a cenoura e cozinhe por 12 minutos.',
      'Bata metade do creme no liquidificador (para manter pedacinhos), misture o creme de leite e o cheddar até derreter.',
    ],
  },

  // Patê
  {
    _id: 3,
    title: 'Patê de Azeitonas Pretas (Tapenade)',
    category: 'pate',
    description:
      'Pasta mediterrânea intensa feita com azeitonas pretas, alcaparras, alho e azeite.',
    prepTime: 10,
    servings: 6,
    difficulty: 'Fácil',
    ingredients: [
      { _id: 1, name: 'Azeitonas pretas sem caroço', quantity: '200 g' },
      { _id: 2, name: 'Alcaparras lavadas e escorridas', quantity: '1 colher de sopa' },
      { _id: 3, name: 'Dente de alho pequeno', quantity: '1 unidade' },
      { _id: 4, name: 'Azeite de oliva extravirgem', quantity: '4 colheres de sopa' },
      { _id: 5, name: 'Suco de limão', quantity: '1 colher de chá' },
    ],
    instructions: [
      'Coloque as azeitonas, as alcaparras, o alho e o suco de limão no processador.',
      'Pulse algumas vezes enquanto adiciona o azeite em fio até formar uma pasta rústica.',
      'Não adicione sal antes de provar, pois azeitonas e alcaparras já são salgadas.',
    ],
  },
];

export default todayRecipesDb;
