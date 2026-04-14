'use server'

import { supabase } from "@/lib/supabase";
import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";

// CAPA 1: ZOD 
const leadSchema = z.object({
  email: z.string().email({ message: "El formato del correo es inválido." }).max(100),
});

// CAPA 3: RATE LIMITING
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ratelimit = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(3, "1 m"),
});

export async function saveLeadAction(formData: FormData) {
  const email = formData.get("email");
  const honeypot = formData.get("telefono_secundario");

  // CAPA 4: HONEYPOT
  if (honeypot) {
    console.warn("Bot bloqueado por Honeypot.");
    return { success: true, isBot: true }; 
  }

  // CAPA 1: VALIDACIÓN ESTRICTA (Zod)
  const parsed = leadSchema.safeParse({ email });
  if (!parsed.success) {
    // CAMBIO 1: Usamos .issues en lugar de .errors
    return { error: parsed.error.issues[0].message };
  }

  // CAPA 3: LIMITACIÓN DE PETICIONES (Rate Limiting)
  // CAMBIO 2: Agregamos 'await' porque en Next.js 15 headers() es asíncrono
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") ?? "127.0.0.1";
  
  const { success: rateLimitSuccess } = await ratelimit.limit(ip);
  
  if (!rateLimitSuccess) {
    return { error: "Has hecho demasiadas peticiones. Por favor, espera un minuto." };
  }

  // GUARDAR EN LA BASE DE DATOS
  const { error: supabaseError } = await supabase
    .from('leads')
    .insert([{ email: parsed.data.email }]);

  if (supabaseError) {
    if (supabaseError.code === '23505') {
      return { error: "¡Ese correo ya está en nuestra lista de espera!" };
    }
    return { error: "Hubo un error en el servidor. Intenta más tarde." };
  }

  return { success: true };
}