// Traducción al inglés de la carta (carta-en.html). Lo que no esté aquí queda tal cual viene de la hoja:
// si agregan un producto nuevo en Drive, sumen su traducción a esta lista.
const EN = {
  // Secciones y grupos
  'Café': 'Coffee', 'Bebidas calientes': 'Hot drinks', 'Bebidas frías': 'Cold drinks', 'Combos': 'Combos',
  'Para acompañar: dulce': 'On the side: sweet', 'Para acompañar: salado': 'On the side: savory',
  'Aperitivos': 'Aperitivo', 'Spritz y copas': 'Spritz & glasses', 'Birras': 'Beers',
  'Sin alcohol': 'Alcohol-free', 'Para picar': 'To share',
  'Sodas botánicas': 'Botanical sodas', 'Spritz de autor': 'Signature spritz', 'Cócteles con vino': 'Wine cocktails',
  // Combos
  'Cappuccino o americano + porción de torta': 'Cappuccino or americano + slice of cake',
  'Granizado de café o cold brew + pastel salado': 'Coffee granita or cold brew + savory pastry',
  'Café con leche + pastel salado': 'Coffee with milk + savory pastry',
  'Tinto + palito de queso, pastel de arequipe o guayaba': 'Tinto + cheese stick, dulce de leche or guava pastry',
  // Café
  'Tinto': 'Tinto (black coffee)', 'Aromática': 'Herbal tea', 'Cappuccino o Latte': 'Cappuccino or latte',
  'Prensa francesa': 'French press', 'Con Disaronno': 'With Disaronno',
  'Cold brew naranja': 'Orange cold brew', 'Limonada de café': 'Coffee lemonade',
  'Granizado de café': 'Coffee granita', 'Caliente o frío': 'Hot or iced',
  // Pastelería
  'Tarta vasca': 'Basque cheesecake', 'Torta de zanahoria': 'Carrot cake', 'Torta de chocolate': 'Chocolate cake',
  'Pastel de arequipe': 'Dulce de leche pastry', 'Pastel de guayaba': 'Guava pastry',
  'Pastel Il Rustico': 'Il Rustico pastry', 'Salami, pepperoni': 'Salami & pepperoni',
  'Pastel de pollo': 'Chicken pastry', 'Pastel de carne': 'Beef pastry',
  'Palito de queso': 'Cheese stick', 'Pastel de jamón y queso': 'Ham & cheese pastry',
  // Para picar
  'Salsa de tomate hecha en casa, mozzarella, tomates secos y albahaca': 'House-made tomato sauce, mozzarella, sun-dried tomatoes & basil',
  'Salsa de tomate hecha en casa, mozzarella y salami': 'House-made tomato sauce, mozzarella & salami',
  'Salsa de tomate hecha en casa, mozzarella y pepperoni': 'House-made tomato sauce, mozzarella & pepperoni',
  'Pizza Hawaiana': 'Hawaiian pizza', 'Pulled pork o jamón de pavo': 'Pulled pork or turkey ham',
  'Crostinis pulled pork': 'Pulled pork crostini', 'Tabla madurados-quesos': 'Cured meats & cheese board',
  // Birras, spritz y copas
  'Michelado': 'Michelada glass',
  'Prosecco + jugo de naranja': 'Prosecco + orange juice', 'Vino tinto espumoso': 'Sparkling red wine',
  'Vino blanco espumoso': 'Sparkling white wine', 'Vino tinto': 'Red wine', 'Vino blanco': 'White wine',
  'Merlot o Malbec': 'Merlot or Malbec',
  // Sin alcohol
  'Agua': 'Water', 'Té Hatsu': 'Hatsu tea',
  'Granada/Naranja, Limonada, Melocotón/Clement, Naranja roja': 'Pomegranate & orange, lemonade, peach & clementine, blood orange',
  // Botanici (los nombres de las bebidas quedan como en la carta)
  'Toronja rosada y blanca': 'Pink & white grapefruit', 'Chile ahumado y naranja': 'Smoked chili & orange',
  'Frambuesa, hibisco y frutos rojos': 'Raspberry, hibiscus & red berries', 'Jengibre andino y asiático': 'Andean & Asian ginger',
  'Rosa de damasco y flores': 'Damask rose & flowers', 'Uva francesa y flor de saúco': 'French grape & elderflower',
  'Francia en burbujas': 'France in bubbles', 'Reino Unido en burbujas': 'The UK in bubbles',
  'Jardín búlgaro en burbujas': 'A Bulgarian garden in bubbles',
  'Vino tinto y viñas de Francia': 'Red wine & Viñas de Francia', 'Vino blanco y viñas de Francia': 'White wine & Viñas de Francia',
  'Vino blanco y valle de las rosas': 'White wine & Valle de las rosas',
  // Promos
  '2 spritz × $50k': '2 spritz for $50k', '2 copas × $30k': '2 glasses for $30k',
};

export const traducirEn = (s) => EN[s] ?? s;
