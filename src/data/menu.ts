export type Product={id:string;name:string;prices:number[];description:string;image?:string};
export const menu: {name:string;items:Product[]}[]=[
  {
    "name": "Panadería dulce",
    "items": [
      {
        "id": "0-0",
        "name": "Pain au chocolat",
        "prices": [
          50
        ],
        "description": ""
      },
      {
        "id": "0-1",
        "name": "Croissant",
        "prices": [
          45
        ],
        "description": ""
      },
      {
        "id": "0-2",
        "name": "Orejas",
        "prices": [
          35
        ],
        "description": ""
      },
      {
        "id": "0-3",
        "name": "Berlinesas",
        "prices": [
          32
        ],
        "description": ""
      },
      {
        "id": "0-4",
        "name": "Roles",
        "prices": [
          48
        ],
        "description": ""
      },
      {
        "id": "0-5",
        "name": "Panqués",
        "prices": [
          90
        ],
        "description": ""
      },
      {
        "id": "0-6",
        "name": "Conchas",
        "prices": [
          27
        ],
        "description": ""
      },
      {
        "id": "0-7",
        "name": "Donas",
        "prices": [
          35
        ],
        "description": ""
      }
    ]
  },
  {
    "name": "Masa madre",
    "items": [
      {
        "id": "1-0",
        "name": "Baguette",
        "prices": [
          42
        ],
        "description": ""
      },
      {
        "id": "1-1",
        "name": "Focaccia",
        "prices": [
          34
        ],
        "description": ""
      },
      {
        "id": "1-2",
        "name": "Hogaza",
        "prices": [
          75
        ],
        "description": ""
      },
      {
        "id": "1-3",
        "name": "Chapata",
        "prices": [
          32
        ],
        "description": ""
      },
      {
        "id": "1-4",
        "name": "Roles salados",
        "prices": [
          70
        ],
        "description": ""
      },
      {
        "id": "1-5",
        "name": "Volcanes salados",
        "prices": [
          47
        ],
        "description": ""
      },
      {
        "id": "1-6",
        "name": "Brioche",
        "prices": [
          157
        ],
        "description": ""
      }
    ]
  },
  {
    "name": "Bebidas calientes",
    "items": [
      {
        "id": "2-0",
        "name": "Espresso",
        "prices": [
          45,
          55
        ],
        "description": "Tradicional / doble"
      },
      {
        "id": "2-1",
        "name": "Americano",
        "prices": [
          45,
          55
        ],
        "description": ""
      },
      {
        "id": "2-2",
        "name": "Cappuccino",
        "prices": [
          55,
          65
        ],
        "description": ""
      },
      {
        "id": "2-3",
        "name": "Cappuccino saborizado",
        "prices": [
          60,
          70
        ],
        "description": "Rompope, Kahlúa, Baileys"
      },
      {
        "id": "2-4",
        "name": "Latte",
        "prices": [
          55,
          65
        ],
        "description": ""
      },
      {
        "id": "2-5",
        "name": "Taro latte",
        "prices": [
          70,
          80
        ],
        "description": ""
      },
      {
        "id": "2-6",
        "name": "Lavanda latte",
        "prices": [
          70,
          80
        ],
        "description": ""
      },
      {
        "id": "2-7",
        "name": "Mocha",
        "prices": [
          70,
          80
        ],
        "description": ""
      },
      {
        "id": "2-8",
        "name": "Macchiato caramelo",
        "prices": [
          70,
          80
        ],
        "description": ""
      },
      {
        "id": "2-9",
        "name": "Té herbal",
        "prices": [
          45
        ],
        "description": "Manzanilla, lavanda y menta; última variedad pendiente de confirmar"
      },
      {
        "id": "2-10",
        "name": "Tisana frutal",
        "prices": [
          65,
          75
        ],
        "description": ""
      },
      {
        "id": "2-11",
        "name": "Chai latte",
        "prices": [
          70,
          80
        ],
        "description": ""
      },
      {
        "id": "2-12",
        "name": "Dirty chai",
        "prices": [
          80,
          90
        ],
        "description": ""
      },
      {
        "id": "2-13",
        "name": "Matcha latte",
        "prices": [
          80,
          90
        ],
        "description": ""
      },
      {
        "id": "2-14",
        "name": "Chocolate artesanal",
        "prices": [
          60,
          70
        ],
        "description": ""
      },
      {
        "id": "2-15",
        "name": "Chocolate especial",
        "prices": [
          65,
          75
        ],
        "description": ""
      }
    ]
  },
  {
    "name": "Bebidas frías",
    "items": [
      {
        "id": "3-0",
        "name": "Cold brew latte",
        "prices": [
          70
        ],
        "description": ""
      },
      {
        "id": "3-1",
        "name": "Cold brew mineral",
        "prices": [
          60
        ],
        "description": ""
      },
      {
        "id": "3-2",
        "name": "Cold brew saborizado",
        "prices": [
          75
        ],
        "description": ""
      },
      {
        "id": "3-3",
        "name": "Bubble tea",
        "prices": [
          90
        ],
        "description": "Té negro, leche condensada, jarabe natural y perlas de tapioca"
      },
      {
        "id": "3-4",
        "name": "Malteada de café",
        "prices": [
          80
        ],
        "description": ""
      },
      {
        "id": "3-5",
        "name": "Fruit latte fresh",
        "prices": [
          70
        ],
        "description": "Leche, espresso y fruta de tu preferencia"
      },
      {
        "id": "3-6",
        "name": "Blue latte",
        "prices": [
          70
        ],
        "description": "Leche, espresso e infusión de blue butterfly"
      },
      {
        "id": "3-7",
        "name": "Matcha lover",
        "prices": [
          90
        ],
        "description": "Matcha, leche y fruta de tu preferencia. Mango, frutos rojos macerados o blue butterfly. Extra: perlas de tapioca; precio pendiente."
      },
      {
        "id": "3-8",
        "name": "Espresso tonic",
        "prices": [
          70
        ],
        "description": ""
      },
      {
        "id": "3-9",
        "name": "Honey lemon",
        "prices": [
          70
        ],
        "description": "Jugo de naranja, limón amarillo, concentrado de fresa, miel de abeja y agua mineral"
      },
      {
        "id": "3-10",
        "name": "Soda italiana",
        "prices": [
          70
        ],
        "description": "Combinaciones y sabores: confirmar transcripción completa"
      },
      {
        "id": "3-11",
        "name": "Limonada de lavanda",
        "prices": [
          65
        ],
        "description": "Extra: perlas de tapioca; precio pendiente"
      },
      {
        "id": "3-12",
        "name": "Limonada de blueberry",
        "prices": [
          65
        ],
        "description": "Jugo de limón, jarabe natural e infusión de butterfly pea flower. Extra: perlas de tapioca; precio pendiente."
      },
      {
        "id": "3-13",
        "name": "Jugo de naranja natural",
        "prices": [
          65
        ],
        "description": ""
      },
      {
        "id": "3-14",
        "name": "Frappuccino",
        "prices": [
          90
        ],
        "description": "Tradicional, Oreo, Baileys"
      },
      {
        "id": "3-15",
        "name": "Frappé",
        "prices": [
          80
        ],
        "description": "Yakult, Nutella, mazapán"
      }
    ]
  },
  {
    "name": "Sándwiches",
    "items": [
      {
        "id": "4-0",
        "name": "Croque monsieur",
        "prices": [
          137
        ],
        "description": "Jamón de pavo ahumado, queso gouda, mostaza Dijon y mayonesa. Gratinado por la parte superior con queso Edam."
      },
      {
        "id": "4-1",
        "name": "American sandwich",
        "prices": [
          112
        ],
        "description": "English muffin o bagel, fundido con mantequilla, huevo revuelto, queso cheddar y tocino ahumado."
      },
      {
        "id": "4-2",
        "name": "Fiorentino",
        "prices": [
          153
        ],
        "description": "Pan focaccia o chapata, queso mozzarella, arúgula, tomate bola, salami, pesto rojo y pesto verde. Detalles de pesto pendientes de confirmar."
      },
      {
        "id": "4-3",
        "name": "Madrileño",
        "prices": [
          132
        ],
        "description": "Pan baguette, jamón serrano, queso manchego, tomate rallado, arúgula y aceite de olivo."
      },
      {
        "id": "4-4",
        "name": "Genova",
        "prices": [
          175
        ],
        "description": "Pan focaccia o chapata, pollo asado, salteado de alcachofa, queso ricota y espinaca, acompañado de queso parmesano."
      },
      {
        "id": "4-5",
        "name": "Palermo",
        "prices": [
          175
        ],
        "description": "Pan hogaza, filete de res asado, tomate deshidratado, cebolla caramelizada, espinaca y queso provolone."
      }
    ]
  }
];
export const featured:Product[]=[{...menu[0].items[1],image:"/images/grano-croissants.webp"},{...menu[0].items[4],image:"/images/grano-roles.webp"},{...menu[0].items[6],image:"/images/grano-conchas.webp"},{...menu[0].items[2],image:"/images/grano-orejas.webp"}];
