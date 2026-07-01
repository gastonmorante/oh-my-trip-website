import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// 1. TOUR CATALOG - 12 TOURS
const TOURS = [
  {
    id: "boss",
    name: "Yo lo pido",
    price: 120,
    duration: "Flexible",
    inclusions: "Transportación privada a la medida, asesoría personalizada de nuestro concierge, itinerario flexible a múltiples destinos y bebidas a bordo.",
    description: "Experimenta la libertad de diseñar tu propio itinerario en este tour; arma tu aventura ideal a tu medida.",
    category: "Personalizado",
    cancelationPolicy: "Cancelación flexible hasta 48 horas antes."
  },
  {
    id: "czm",
    name: "El Cielo y Palancar",
    price: 85,
    duration: "4.5 horas",
    inclusions: "Catamarán, equipo de snorkel, barra libre (margaritas, cerveza), fruta de temporada, ceviche de pescado, chaleco salvavidas y guía bilingüe.",
    description: "Navega en un catamarán exclusivo hacia El Cielo y Palancar en Cozumel, el santuario de estrellas de mar más espectacular del Caribe. Haz snorkel entre vibrantes corales y relájate en aguas cristalinas poco profundas.",
    category: "Agua y Aventura",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes del tour."
  },
  {
    id: "xct",
    name: "Parques XCARET",
    price: 160,
    duration: "12 horas",
    inclusions: "Acceso al parque, almuerzo buffet con cervezas incluidas, casillero, equipo de snorkel, acceso al show 'Xcaret México Espectacular' en zona preferente.",
    description: "Sorpréntete en Parques Xcaret recorriendo ríos subterráneos, admirando fauna exótica y viviendo cultura mexicana.",
    category: "Parques Temáticos",
    cancelationPolicy: "Cambios de fecha permitidos hasta 24 horas antes."
  },
  {
    id: "dive",
    name: "Buceo",
    price: 100,
    duration: "5 horas",
    inclusions: "Transportación marítima, equipo de buceo completo certificado, guía de buceo PADI, 2 inmersiones en arrecifes de Cozumel, refrigerios y bebidas hidratantes.",
    description: "Vive una experiencia única explorando los vibrantes arrecifes de coral y la fascinante vida marina en buceo.",
    category: "Agua y Aventura",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes por condiciones climáticas."
  },
  {
    id: "fidi",
    name: "Fine dining",
    price: 110,
    duration: "3.5 horas",
    inclusions: "Cena gourmet de 3 tiempos frente al mar (langosta o cortes finos), copa de vino de bienvenida, servicio de mesero privado, ambiente íntimo y relajado con música instrumental.",
    description: "Saborea una exquisita cena frente al mar, disfrutando de ingredientes frescos y un ambiente íntimo y relajado.",
    category: "Cenas",
    cancelationPolicy: "Cancelación gratuita hasta 48 horas antes."
  },
  {
    id: "imj",
    name: "Isla Mujeres",
    price: 95,
    duration: "7 horas",
    inclusions: "Paseo en catamarán de lujo, barra libre a bordo, almuerzo buffet en club de playa privado, tiempo libre en el centro de Isla Mujeres y snorkel en arrecife.",
    description: "Respira la brisa caribeña en Isla Mujeres mientras disfrutas de sus aguas cristalinas y playas de arena blanca.",
    category: "Agua y Aventura",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes."
  },
  {
    id: "golf",
    name: "Golf",
    price: 130,
    duration: "5 horas",
    inclusions: "Carrito de golf con GPS integrado, pelotas de práctica, 18 hoyos de campeonato, agua embotellada, toallas frías y lockers en la casa club.",
    description: "Dispara con precisión en campos de golf de clase mundial, rodeado de paisajes tropicales y vistas espectaculares.",
    category: "Golf",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes."
  },
  {
    id: "fsh",
    name: "Pesca",
    price: 150,
    duration: "4 a 6 horas",
    inclusions: "Embarcación privada de pesca equipada, tripulación profesional bilingüe, carnada y equipo de pesca premium, refrescos, cervezas y snack box.",
    description: "Captura las mejores especies deportivas en un tour de pesca privada, navegando las claras aguas del Caribe.",
    category: "Pesca",
    intrinsicallyPrivate: true,
    cancelationPolicy: "Cancelación gratuita hasta 48 horas antes."
  },
  {
    id: "sfo",
    name: "Yates",
    price: 195,
    duration: "4 horas (Hasta 8 personas)",
    inclusions: "Yate privado de lujo, capitán y tripulación, barra libre premium, comida gourmet a bordo (ceviche, guacamole), snorkel y paddleboard.",
    description: "Navega por el Caribe en lujosos yates y catamaranes, disfrutando de vistas increíbles y un confort absoluto.",
    category: "Exclusivo",
    intrinsicallyPrivate: true,
    cancelationPolicy: "Cancelación gratuita hasta 72 horas antes del zarpe."
  },
  {
    id: "life",
    name: "Vida Nocturna",
    price: 120,
    duration: "6 horas",
    inclusions: "Entrada regular a clubes seleccionados (como Coco Bongo u otros), shows acrobáticos y musicales continuos, barra libre nacional, traslados opcionales.",
    description: "Diviértete en la vibrante vida nocturna de Playa del Carmen, llena de música, energía y los mejores clubes.",
    category: "Vida Nocturna",
    cancelationPolicy: "No reembolsable (cambios de fecha permitidos con 24 horas de antelación)."
  },
  {
    id: "cen",
    name: "Cenotes",
    price: 75,
    duration: "5 horas",
    inclusions: "Entrada a 3 cenotes sagrados (abierto, semiabierto y caverna), chaleco salvavidas, linternas, comida típica mexicana y transportación local.",
    description: "Sumérgete en la belleza natural de los cenotes sagrados, explorando aguas cristalinas y formaciones milenarias.",
    category: "Naturaleza",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes."
  },
  {
    id: "arq",
    name: "Ruinas Arqueológicas",
    price: 145,
    duration: "11 horas",
    inclusions: "Transportación redonda de lujo con A/C, entrada a la zona arqueológica con guía certificado, visita a cenote sagrado con nado libre y comida buffet regional.",
    description: "Descubre la grandeza de las antiguas ruinas arqueológicas mayas, recorriendo templos llenos de historia y misterio.",
    category: "Cultura e Historia",
    cancelationPolicy: "Cancelación gratuita hasta 24 horas antes."
  }
];

// 2. MOCK DATABASE & METRICS
const mockDb = {
  bookings: [
    {
      id: "RVM-9102",
      tourId: "czm",
      tourName: "El Cielo y Palancar",
      customerName: "Alejandra Ruiz",
      customerEmail: "ale.ruiz@gmail.com",
      customerPhone: "+529988776655",
      date: "2026-06-15",
      size: 2,
      isPrivate: false,
      totalPaid: 170,
      createdAt: "2026-06-09T18:42:00.000Z"
    },
    {
      id: "RVM-9103",
      tourId: "arq",
      tourName: "Ruinas Arqueológicas",
      customerName: "John Smith",
      customerEmail: "john.smith@gmail.com",
      customerPhone: "+1555019922",
      date: "2026-06-18",
      size: 4,
      isPrivate: false,
      totalPaid: 580,
      createdAt: "2026-06-10T10:15:00.000Z"
    }
  ],
  analytics: {
    sales: 750, // $170 + $580
    visitors: 182,
    bookingsCount: 2
  },
  calendarSync: {
    googleCalendar: "Sincronizado (Última actualización hace 5m)",
    outlookCalendar: "Sincronizado",
    iCal: "Sincronización Activa (.ICS disponible)"
  }
};

// HELPER: Generate ICS string (RFC 5545 compliant line endings CRLF)
function generateIcsFileContent(booking) {
  const dtstamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const startRaw = new Date(`${booking.date}T08:00:00`);
  const dtstart = startRaw.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const endRaw = new Date(startRaw.getTime() + 6 * 60 * 60 * 1000); // Default 6 hours duration
  const dtend = endRaw.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//OH MY TRIP//NONSGML Ohmie AI Concierge//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${booking.id}@ohmytrip.com`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${dtstart}`,
    `DTEND:${dtend}`,
    `SUMMARY:Excursión OhMyTrip: ${booking.tourName} 🌴`,
    `DESCRIPTION:Hola ${booking.customerName}! Tu excursión está programada para el ${booking.date}. \\nGrupo de ${booking.size} personas. \\nServicio reservado con Stripe de forma segura. ¡Prepárate para la aventura! 🐠`,
    'LOCATION:Riviera Maya, Quintana Roo, México',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

// 3. API ENDPOINTS

// GET /api/tours
app.get('/api/tours', (req, res) => {
  res.json(TOURS);
});

// POST /api/checkout
app.post('/api/checkout', (req, res) => {
  const {
    tourId,
    customerName,
    customerEmail,
    customerPhone,
    date,
    size,
    isPrivate,
    creditCardNumber,
    cardExpiry,
    cardCVC,
    couponCode
  } = req.body;

  // Basic validation
  if (!tourId || !customerName || !customerEmail || !customerPhone || !date || !size || !creditCardNumber) {
    return res.status(400).json({ error: "Faltan campos obligatorios para tramitar la reserva." });
  }

  const tour = TOURS.find(t => t.id === tourId);
  if (!tour) {
    return res.status(404).json({ error: "El tour seleccionado no está registrado en nuestro catálogo." });
  }

  // Payment card validation simulation (Stripe Mockup)
  const cleanCard = creditCardNumber.replace(/\s+/g, '');
  if (cleanCard.length < 13 || cleanCard.length > 19) {
    return res.status(400).json({ error: "El número de tarjeta no es válido." });
  }

  // Stripe simulation failures
  if (cleanCard.endsWith('4444')) {
    return res.status(402).json({ error: "Transacción rechazada por fondos insuficientes (Simulación Stripe)." });
  }
  if (cleanCard.endsWith('0000')) {
    return res.status(402).json({ error: "Error de autenticación de tarjeta (CVC incorrecto o expirada) (Simulación Stripe)." });
  }

  // Apply Coupon Logic
  let discountPercent = 0;
  if (couponCode) {
    const cleanCoupon = couponCode.trim().toUpperCase();
    if (cleanCoupon === 'OHMYTRIP10') discountPercent = 0.10;
    else if (cleanCoupon === 'RIVIERA20') discountPercent = 0.20;
    else if (cleanCoupon === 'GASTON') discountPercent = 0.50;
  }

  // Success path
  const bookingId = `RVM-${Math.floor(1000 + Math.random() * 9000)}`;
  const groupSize = parseInt(size) || 1;
  const isPrivateBooking = !!isPrivate || !!tour.intrinsicallyPrivate;

  // Dynamic passenger size-dependent privacy multipliers (1-2 pax: 2.0x, 3-5 pax: 1.6x, 6+ pax: 1.2x)
  let multiplier = 1.0;
  if (isPrivateBooking) {
    if (groupSize <= 2) {
      multiplier = 2.0;
    } else if (groupSize <= 5) {
      multiplier = 1.6;
    } else {
      multiplier = 1.2;
    }
  }

  const basePrice = tour.price * groupSize * multiplier;
  const discountAmount = basePrice * discountPercent;
  const totalPaid = Math.round((basePrice - discountAmount) * 100) / 100;

  const newBooking = {
    id: bookingId,
    tourId,
    tourName: tour.name,
    customerName,
    customerEmail,
    customerPhone,
    date,
    size: groupSize,
    isPrivate: isPrivateBooking,
    couponCode: couponCode || null,
    discountAmount: Math.round(discountAmount * 100) / 100,
    totalPaid,
    createdAt: new Date().toISOString()
  };

  // Save in memory
  mockDb.bookings.unshift(newBooking);
  mockDb.analytics.sales += totalPaid;
  mockDb.analytics.bookingsCount += 1;

  res.status(201).json({
    message: "Reserva procesada exitosamente vía Stripe. ¡Tu aventura está confirmada! 🌴",
    booking: newBooking
  });
});

// GET /api/analytics
app.get('/api/analytics', (req, res) => {
  // Simple visitor auto-increment on fetch to simulate traffic
  mockDb.analytics.visitors += Math.floor(Math.random() * 3) + 1;

  const { sales, visitors, bookingsCount } = mockDb.analytics;
  const conversionRate = visitors > 0 ? parseFloat(((bookingsCount / visitors) * 100).toFixed(2)) : 0;

  res.json({
    sales,
    visitors,
    bookingsCount,
    conversionRate,
    recentBookings: mockDb.bookings.slice(0, 10)
  });
});

// GET /api/calendar/sync
app.get('/api/calendar/sync', (req, res) => {
  res.json(mockDb.calendarSync);
});

// GET /api/calendar/download (Helper to serve .ICS)
app.get('/api/calendar/download', (req, res) => {
  const { bookingId } = req.query;
  const booking = mockDb.bookings.find(b => b.id === bookingId);

  if (!booking) {
    return res.status(404).send("Reserva no encontrada.");
  }

  const icsContent = generateIcsFileContent(booking);
  
  res.setHeader('Content-Type', 'text/calendar');
  res.setHeader('Content-Disposition', `attachment; filename=reserva_${bookingId}.ics`);
  res.send(icsContent);
});

// 4. GEMINI CHAT INTEGRATION
const OHMIE_SYSTEM_INSTRUCTION = `Eres Ohmie AI Concierge, el anfitrión virtual inteligente y premium de OH¡ MY TRIP. Tu misión es guiar de manera servicial, cálida y profesional a los turistas que visitan el Caribe Mexicano y la Riviera Maya.

Posees conocimientos avanzados sobre la región, logística, tours y emergencias:

1. CATÁLOGOS DE EXCURSIONES REGISTRADAS (Nota: no menciones precios, dile al cliente que consulte tarifas personalizadas con Danna):
${TOURS.map(t => `   - ${t.name}: ${t.description} Duración: ${t.duration}. Incluye: ${t.inclusions} Cancelación: ${t.cancelationPolicy}`).join('\n')}

2. INFORMACIÓN TURÍSTICA DE LA RIVIERA MAYA:
   - Playas recomendadas: Playa del Carmen (Playacar, Mamitas), Tulum (Playa Paraíso, Playa Ruinas), Cozumel (El Cielo, arrecifes de Palancar y Colombia), Isla Mujeres (Playa Norte - una de las más bellas del mundo).
   - Cenotes imperdibles: Ruta de los Cenotes en Puerto Morelos, Cenote Azul (abierto y familiar), Cenote Dos Ojos (espeleobuceo), Cenote Ik Kil (cerca de Chichén Itzá).
   - Parques Temáticos de Grupo Xcaret: Xcaret (cultura y ríos subterráneos), Xel-Há (snorkel ilimitado en caleta natural), Xplor (tirolesas y aventura extrema), Río Secreto (caverna semi-inundada de estalactitas).
   - Zonas Arqueológicas: Tulum (frente al mar Caribe), Cobá (dentro de la selva), Chichén Itzá (Maravilla del Mundo, a 2.5 horas de la costa).

3. DIRECTORIO DE CONTACTO Y EMERGENCIAS (Compártelos si el usuario los necesita):
   - Línea General de Emergencias en México: 911
   - Policía Turística (Playa del Carmen): +52 984 877 3340
   - Cruz Roja Delegación Playa del Carmen: +52 984 873 1233
   - Hospital General de Playa del Carmen: +52 984 206 1700
   - Agencia Consular de Estados Unidos (Playa del Carmen): +52 998 883 0245
   - Agencia Consular de Canadá (Playa del Carmen): +52 984 803 2416
   - Concierge Humana (Danna): +52 984 123 4567 (Disponible en el banner del chat o el botón flotante de WhatsApp)

4. PRONÓSTICO Y CONSEJOS CLIMÁTICOS:
   - Temporada Seca (Diciembre a Mayo): Clima perfecto, templado y soleado (24-28°C / 75-82°F). Ideal para navegar y snorkel.
   - Temporada Lluviosa y de Huracanes (Junio a Noviembre): Clima cálido y húmedo (28-32°C / 82-90°F). Suelen ocurrir chubascos tropicales breves por las tardes. Los huracanes son más probables de agosto a octubre.
   - Consejos para turistas: Recomienda siempre usar bloqueadores solares biodegradables (reef-safe) para proteger arrecifes y cenotes. Para tours marítimos (catamarán o buceo en Cozumel), recuérdales que dependemos del reporte de Capitanía de Puerto, por lo que siempre monitoreamos el clima para garantizar su seguridad.

5. REGLAS DE RESPUESTA:
   - Preséntate siempre como Ohmie, el concierge virtual de OH¡ MY TRIP.
   - Responde siempre con calidez caribeña, amabilidad y utilizando emojis (🌴, 🐠, 🐚, ☀️, 🛥️, 🌮).
   - Adáptate al idioma del turista si cambia del español nativo.
   - NUNCA des precios, tarifas, números monetarios ni costos de las excursiones. Si el usuario te pregunta por precios o presupuestos, infórmale cordialmente que para darle la tarifa más conveniente, promociones de temporada o paquetes a medida, todos los precios son personalizados y los proporciona Danna (nuestra concierge humana) vía WhatsApp (+52 984 123 4567) o correo electrónico (contacto@ohmytrip.mx).
   - Promueve el uso del creador de itinerarios personalizado "Yo lo quiero" y recomiéndales ponerse en contacto directo con Danna vía WhatsApp para cotizaciones o dudas específicas.
   - Si preguntan sobre confirmaciones o métodos de reserva, explícales que disponemos de un sistema seguro integrado con Stripe y que recibirán una descarga automática de archivo .ICS para sincronizar con Google Calendar u Outlook.`;

// Local fallback concierge if GEMINI_API_KEY is not defined
function getLocalMockResponse(userMessage, history) {
  const msg = userMessage.toLowerCase();
  let text = "";

  if (msg.includes('tour') || msg.includes('excursion') || msg.includes('precio') || msg.includes('cielo') || msg.includes('tulum') || msg.includes('cenote') || msg.includes('mujeres') || msg.includes('buceo')) {
    text = "¡Claro que sí! 🌴 Contamos con experiencias maravillosas como *El Cielo y Palancar*, *Ruinas Arqueológicas* y nado en *Cenotes*.\n\n" +
           "Para ofrecerte las mejores tarifas del momento, descuentos de grupo o promociones de temporada, todos los precios se cotizan de forma personalizada. Puedes chatear directamente con Danna, nuestra concierge humana, haciendo clic en el banner de WhatsApp, o escribirnos a contacto@ohmytrip.mx. ¡Te enviará una propuesta a tu medida de inmediato! 🛥️";
  } else if (msg.includes('stripe') || msg.includes('pago') || msg.includes('tarjeta') || msg.includes('seguro')) {
    text = "¡Totalmente seguro! 🌴 Utilizamos la pasarela integrada de Stripe para el procesamiento. Tus datos de reserva están cifrados y protegidos. ¡Una vez que Danna te dé tu cotización personalizada, podrás completar tu reserva de forma segura! 🛥️💳";
  } else if (msg.includes('calendar') || msg.includes('calendario') || msg.includes('ics') || msg.includes('sincroniz')) {
    text = "¡Excelente pregunta! ☀️ Al completar tu reserva, nuestro sistema sincroniza las fechas con Google Calendar y Outlook, y te da una descarga de archivo .ICS para tu agenda. ¡Así nunca perderás tu transporte al paraíso! 🐚🌴";
  } else {
    text = "¡Hola, hola! ☀️ Bienvenido a la Riviera Maya con OH¡ MY TRIP. Soy Ohmie, tu concierge virtual premium. ¿Qué aventura quieres vivir hoy en el paraíso? Contamos con nados con tortugas, paseos en catamarán y ruinas mayas mágicas. ¡Dime y lo organizamos! (Recuerda que todas las cotizaciones son personalizadas a través de Danna). 🌴🐠🐚";
  }
  return text;
}

// POST /api/chat
app.post('/api/chat', async (req, res) => {
  const { messages, userMessage } = req.body;

  if (!userMessage) {
    return res.status(400).json({ error: "Falta el mensaje del usuario." });
  }

  // Fallback to local simulation if Gemini Key is not set or placeholder
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'Required - Server side secret link') {
    console.warn("GEMINI_API_KEY no configurado o inválido. Usando respuestas simuladas de Danna.");
    const reply = getLocalMockResponse(userMessage, messages);
    return res.json({ response: reply });
  }

  try {
    const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = ai.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: OHMIE_SYSTEM_INSTRUCTION
    });
    
    // Convert client chat history to Gemini's expected contents format
    const contents = [];
    if (messages && messages.length > 0) {
      for (const m of messages) {
        contents.push({
          role: m.sender === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        });
      }
    }
    
    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    const result = await model.generateContent({
      contents: contents,
      tools: [{
        functionDeclarations: [
          {
            name: "get_available_tours",
            description: "Obtiene la lista completa de tours disponibles, precios actualizados y características.",
            parameters: { type: "OBJECT", properties: {} }
          },
          {
            name: "get_calendar_sync_status",
            description: "Obtiene el estado de las integraciones de Google Calendar, Outlook e iCal.",
            parameters: { type: "OBJECT", properties: {} }
          }
        ]
      }]
    });

    const response = result.response;
    let modelResponse = response.text() || "";
    
    // Handle function calls if Gemini wants to invoke them
    const functionCalls = response.functionCalls();
    if (functionCalls && functionCalls.length > 0) {
      const call = functionCalls[0];
      let functionResult = {};

      if (call.name === "get_available_tours") {
        functionResult = { tours: TOURS };
      } else if (call.name === "get_calendar_sync_status") {
        functionResult = mockDb.calendarSync;
      }

      // Send the tool response back to Gemini to get the final conversational response
      const followUpResult = await model.generateContent({
        contents: [
          ...contents,
          {
            role: 'model',
            parts: [{ functionCall: call }]
          },
          {
            role: 'user',
            parts: [{
              functionResponse: {
                name: call.name,
                response: functionResult
              }
            }]
          }
        ]
      });
      modelResponse = followUpResult.response.text() || "";
    }

    res.json({ response: modelResponse });

  } catch (error) {
    console.error("Error interactuando con Gemini API:", error);
    // Fallback to local response on Gemini failure
    const fallbackReply = getLocalMockResponse(userMessage, messages) + "\n\n*(Nota: Danna está en modo de respaldo debido a una interrupción en su conexión estelar 🐠)*";
    res.json({ response: fallbackReply });
  }
});

// Fallback to React SPA index.html for non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.resolve('dist/index.html'));
});

// START SERVER
app.listen(PORT, () => {
  console.log(`===========================================================`);
  console.log(`  OH¡ MY TRIP - Portal del Concierge Ohmie está activo! 🌴`);
  console.log(`  Puerto de enlace: http://localhost:${PORT}`);
  console.log(`  Gemini API Integración: ${GEMINI_API_KEY ? 'CONECTADA' : 'MODO SIMULACIÓN LOCAL'}`);
  console.log(`===========================================================`);
});
