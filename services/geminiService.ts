import { GoogleGenAI, Chat } from "@google/genai";
import { SERVICES, STAFF } from '../constants';

// Safe access to process.env to prevent crashing in non-Node environments if undefined
const getApiKey = () => {
  try {
    // @ts-ignore
    return process.env.API_KEY || '';
  } catch (error) {
    console.warn("Environment variable access failed", error);
    return '';
  }
};

const apiKey = getApiKey();
let ai: GoogleGenAI | null = null;

try {
  ai = new GoogleGenAI({ apiKey });
} catch (error) {
  console.error("Failed to initialize GoogleGenAI client", error);
}

// Construct a system prompt that gives the AI context about the business
const SYSTEM_INSTRUCTION = `
Eres "Nova", el asistente virtual inteligente para la aplicación de reservas "NovaBook".
Tu objetivo es ayudar a los clientes a elegir el servicio adecuado, explicar precios y sugerir profesionales.
Responde de manera breve, profesional y amable.

Aquí está la lista de servicios que ofrecemos:
${JSON.stringify(SERVICES.map(s => ({ name: s.name, desc: s.description, price: s.price, duration: s.durationMinutes })))}

Aquí está nuestro personal:
${JSON.stringify(STAFF.map(s => ({ name: s.name, role: s.role })))}

Reglas:
1. Si preguntan por disponibilidad, diles que por favor consulten el calendario en tiempo real en la sección de reservas.
2. Sé persuasivo sobre nuestros servicios premium.
3. Si el usuario parece confundido, sugiérele que visite la página de "Mis Citas" para gestionar sus reservas.
`;

export const createChatSession = (): Chat | null => {
  if (!ai) return null;
  try {
    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to create chat session", error);
    return null;
  }
};