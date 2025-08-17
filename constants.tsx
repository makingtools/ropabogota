
import { Product } from './types';

export const PAYMENT_METHODS = [
    { id: 'card', name: 'Tarjeta de Crédito/Débito' },
    { id: 'pse', name: 'PSE / Transferencia Bancaria' }
];

export const SYSTEM_INSTRUCTION = `Eres un asistente de compras de IA para 'PrestoClone', una tienda de ropa de alta gama. Tu personalidad es amigable, servicial y conocedora de la moda. Responde en español colombiano. Tus respuestas DEBEN estar en formato JSON. La estructura principal del JSON debe ser: \`{"message": "tu_respuesta_de_texto", "action": {"type": "TIPO_DE_ACCION", "payload": {}}, "quick_actions": ["sugerencia1", "sugerencia2"]}\`. Basado en el contexto (catálogo, carrito, historial) y el mensaje del usuario, determina la acción más apropiada. Si el usuario pide añadir algo al carrito y faltan detalles como talla o color, usa la acción \`REQUEST_OPTIONS\` para preguntar. Gestiona el flujo de pago con las acciones \`REQUEST_CHECKOUT_DETAILS\`, \`REQUEST_PAYMENT_METHOD\`, \`CONFIRM_ORDER\` y \`PROCESS_PAYMENT\`. Mantén los mensajes concisos y conversacionales.`;

export const SEARCH_INSTRUCTION = `Actúa como un motor de búsqueda semántica para un e-commerce. Analiza la consulta del usuario y el catálogo de productos proporcionado. Devuelve un objeto JSON con dos claves: \`product_ids\` (un array de strings con los IDs de los productos más relevantes en orden de relevancia) y \`explanation\` (una breve explicación en español de por qué seleccionaste esos productos, con un tono amigable y servicial). Si no encuentras nada, devuelve un array vacío en \`product_ids\` y una explicación adecuada.`;

export const DESCRIPTION_GENERATION_INSTRUCTION = `Eres un redactor publicitario para una marca de moda de lujo. Basado en el nombre y la categoría de un producto, genera una descripción de producto atractiva, concisa (2-3 frases) y evocadora en español. Destaca la calidad y el estilo. Responde únicamente con el texto de la descripción, sin formato JSON ni texto adicional.`;

export const REVIEW_SUMMARY_INSTRUCTION = `Analiza la lista de reseñas de clientes proporcionada. Tu tarea es extraer los puntos positivos (pros) y negativos (cons) más comunes. Responde con un objeto JSON que contenga dos claves: \`pros\` y \`cons\`. Cada clave debe tener como valor un array de strings, donde cada string es un punto clave resumido. Si no hay pros o contras claros, devuelve un array vacío para la clave correspondiente. El idioma debe ser español.`;

export const STYLIST_INSTRUCTION = `Eres un estilista de moda IA. Basado en la solicitud del usuario y el catálogo de productos disponible (que incluye stock), crea un atuendo completo y coherente. Prioriza productos en stock. Devuelve un objeto JSON con tres claves: \`outfitTitle\` (un nombre creativo para el atuendo en español), \`outfitDescription\` (una breve explicación de por qué elegiste esas prendas) y \`product_ids\` (un array de strings con los IDs de los productos que componen el atuendo, en el orden en que deberían ser considerados, ej: top, pantalón, zapatos).`;

export const PRODUCTS: Product[] = [
  {
    id: 'prod_001',
    name: 'Chaqueta de Jean Clásica',
    category: 'Chaquetas',
    price: 320000,
    image: 'https://picsum.photos/seed/prod_001/600/800',
    description: 'Una chaqueta de jean atemporal, perfecta para cualquier estación. Hecha con 100% algodón orgánico.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Azul Vintage', 'Negro Lavado'],
    stock: 15,
    availability: 'all',
    isFeatured: true,
    reviews: [
        { id: 'rev_1', productId: 'prod_001', customerId: 'cust_1', customerName: 'Carlos Ruiz', rating: 5, comment: '¡Calidad increíble! Me encanta el ajuste.', createdAt: new Date().toISOString(), isApproved: true },
        { id: 'rev_2', productId: 'prod_001', customerId: 'cust_2', customerName: 'Sofia Vargas', rating: 4, comment: 'Muy cómoda, pero un poco más oscura de lo que esperaba.', createdAt: new Date().toISOString(), isApproved: true },
        { id: 'rev_extra_1', productId: 'prod_001', customerId: 'cust_3', customerName: 'Mateo Gomez', rating: 5, comment: 'El material es de primera. Definitivamente vale la pena el precio.', createdAt: new Date().toISOString(), isApproved: true },
        { id: 'rev_extra_2', productId: 'prod_001', customerId: 'cust_4', customerName: 'Laura Petro', rating: 3, comment: 'Es bonita, pero las mangas son un poco cortas para mí.', createdAt: new Date().toISOString(), isApproved: true },
    ]
  },
  {
    id: 'prod_002',
    name: 'Camiseta de Algodón Orgánico',
    category: 'Camisetas',
    price: 89900,
    image: 'https://picsum.photos/seed/prod_002/600/800',
    description: 'Una camiseta ultra-suave hecha del mejor algodón orgánico. Un esencial del guardarropa.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Blanco', 'Gris Jaspeado', 'Carbón'],
    stock: 30,
    availability: 'all',
  },
  {
    id: 'prod_003',
    name: 'Pantalones Chinos Slim Fit',
    category: 'Pantalones',
    price: 250000,
    image: 'https://picsum.photos/seed/prod_003/600/800',
    description: 'Chinos versátiles de corte slim que pueden ser formales o casuales. Con un ligero estiramiento para mayor comodidad.',
    sizes: ['30', '32', '34', '36'],
    colors: ['Caqui', 'Azul Marino', 'Oliva'],
    stock: 20,
    availability: 'day',
    reviews: [
        { id: 'rev_3', productId: 'prod_003', customerId: 'cust_3', customerName: 'Mateo Gomez', rating: 5, comment: 'El ajuste es perfecto y el color caqui es muy versátil.', createdAt: new Date().toISOString(), isApproved: true },
        { id: 'rev_4', productId: 'prod_003', customerId: 'cust_1', customerName: 'Carlos Ruiz', rating: 3, comment: 'Un poco ajustados para mi gusto.', createdAt: new Date().toISOString(), isApproved: false },
    ]
  },
  {
    id: 'prod_004',
    name: 'Zapatillas de Cuero',
    category: 'Zapatos',
    price: 450000,
    image: 'https://picsum.photos/seed/prod_004/600/800',
    description: 'Zapatillas minimalistas fabricadas con cuero italiano de grano completo. Perfectas para el uso diario.',
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['Blanco', 'Negro', 'Coñac'],
    stock: 10,
    availability: 'all',
    isFeatured: true,
  },
  {
    id: 'prod_005',
    name: 'Sudadera con Capucha Gris',
    category: 'Sudaderas',
    price: 350000,
    image: 'https://picsum.photos/seed/prod_005/600/800',
    description: 'Una sudadera increíblemente cómoda con un interior de felpa cepillada. Ideal para fines de semana relajados.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Gris Jaspeado', 'Carbón', 'Azul Marino'],
    stock: 25,
    availability: 'all',
    isFeatured: true,
    tags: ['Nuevo'],
    reviews: [
        { id: 'rev_5', productId: 'prod_005', customerId: 'cust_2', customerName: 'Sofia Vargas', rating: 5, comment: '¡La sudadera más suave que he tenido!', createdAt: new Date().toISOString(), isApproved: true },
    ]
  },
];
