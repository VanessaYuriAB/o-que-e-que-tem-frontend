const today = new Date().toISOString().split('T')[0];

const itemsMenu = [
  // verduras e legumes
  {
    _id: 1,
    productName: 'Abóbora',
    category: 'verduras-legumes',
    qtyAvailable: 10,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 2,
    productName: 'Espinafre',
    category: 'verduras-legumes',
    qtyAvailable: 10,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 3,
    productName: 'Cenoura',
    category: 'verduras-legumes',
    qtyAvailable: 10,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // carboidratos
  {
    _id: 4,
    productName: 'Mandioca',
    category: 'carboidratos',
    qtyAvailable: 8,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 5,
    productName: 'Batata',
    category: 'carboidratos',
    qtyAvailable: 20,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 6,
    productName: 'Macarrão integral',
    category: 'carboidratos',
    qtyAvailable: 20,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // leguminosas e oleaginosas
  {
    _id: 7,
    productName: 'Grão de bico',
    category: 'leguminosas-oleaginosas',
    qtyAvailable: 25,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 8,
    productName: 'Feijão preto',
    category: 'leguminosas-oleaginosas',
    qtyAvailable: 30,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 9,
    productName: 'Linhaça',
    category: 'leguminosas-oleaginosas',
    qtyAvailable: 30,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // leites e derivados
  {
    _id: 10,
    productName: 'Leite de soja',
    category: 'leites-derivados',
    qtyAvailable: 15,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 11,
    productName: 'Queijo muçarela',
    category: 'leites-derivados',
    qtyAvailable: 12,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 12,
    productName: 'Leite integral',
    category: 'leites-derivados',
    qtyAvailable: 18,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // carnes, ovos e peixes
  {
    _id: 13,
    productName: 'Peito de frango',
    category: 'carnes-ovos-peixes',
    qtyAvailable: 18,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 14,
    productName: 'Carne de soja (PTS)',
    category: 'carnes-ovos-peixes',
    qtyAvailable: 60,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 15,
    productName: 'Ovo de codorna',
    category: 'carnes-ovos-peixes',
    qtyAvailable: 60,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // óleos e gorduras
  {
    _id: 16,
    productName: 'Azeite de oliva',
    category: 'oleos-gorduras',
    qtyAvailable: 8,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 17,
    productName: 'Óleo de gergelim',
    category: 'oleos-gorduras',
    qtyAvailable: 22,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 18,
    productName: 'Manteiga',
    category: 'oleos-gorduras',
    qtyAvailable: 8,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // açucares e doces
  {
    _id: 19,
    productName: 'Açúcar mascavo',
    category: 'acucares-doces',
    qtyAvailable: 40,
    partnerName: 'Mercado 1',
    availableUntil: today,
  },
  {
    _id: 20,
    productName: 'Mel',
    category: 'acucares-doces',
    qtyAvailable: 14,
    partnerName: 'Mercado 2',
    availableUntil: today,
  },
  {
    _id: 21,
    productName: 'Melado de cana',
    category: 'acucares-doces',
    qtyAvailable: 14,
    partnerName: 'Mercado 3',
    availableUntil: today,
  },

  // produto com prazo de validade expirado
  {
    _id: 22,
    productName: 'Produto com prazo expirado',
    category: 'acucares-doces',
    qtyAvailable: 5,
    partnerName: 'Mercado',
    availableUntil: '2026-11-28',
  },

  // produto com qtdd zero
  {
    _id: 23,
    productName: 'Produto com qtdd zero',
    category: 'acucares-doces',
    qtyAvailable: 0,
    partnerName: 'Mercado',
    availableUntil: today,
  },
];

/* carboidratos | verduras e legumes | leites e derivados | carnes, ovos e peixes | leguminosas e oleaginosas | óleos e gorduras | açucares e doces */

export default itemsMenu;
