import emailjs from '@emailjs/browser';
import { GREETING_MESSAGE, v1Messages, v2Messages, allMessages } from '../data/messages';
import { EMAILJS_CONFIG } from '../config/emailConfig';

export const SEEN_MESSAGES_KEY = 'nutriMensajesVistos';
export const SEEN_SCENES_KEY = 'nutriEscenasVistas';
export const EMAIL_CYCLE_COUNT_KEY = 'nutriEmailCycleCount';

export const NUTRI_MODES = [
  'guitar',
  'narcissus',
  'chocolate',
  'drawing',
  'pomni',
  'floating',
  'burrito',
];

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Lee y migra retrocompatiblemente los mensajes ya vistos desde localStorage.
 * En v1 se guardaban índices numéricos (ej. [3, 14]); los convertimos a "v1-3", "v1-14".
 */
function loadSeenMessageIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_MESSAGES_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    const normalized = raw
      .map((item) => {
        if (typeof item === 'number') return `v1-${item}`;
        if (typeof item === 'string') return item;
        return null;
      })
      .filter(Boolean);
    return Array.from(new Set(normalized));
  } catch {
    return [];
  }
}

function saveSeenMessageIds(ids) {
  try {
    localStorage.setItem(SEEN_MESSAGES_KEY, JSON.stringify(ids));
  } catch {
    // Silencioso si el almacenamiento está restringido
  }
}

/**
 * Envía un correo silencioso vía EmailJS a Paul cuando se completan TODOS los mensajes.
 * Nunca muestra alertas ni interrumpe la experiencia si falta la Public Key o no hay internet.
 */
async function notifyCycleCompletedSilently(totalMessagesCount) {
  const { serviceId, templateId, publicKey, recipientEmail } = EMAILJS_CONFIG;
  if (!serviceId || !templateId || !publicKey) return;

  try {
    const completedCycles = Number(localStorage.getItem(EMAIL_CYCLE_COUNT_KEY) || '0') + 1;
    localStorage.setItem(EMAIL_CYCLE_COUNT_KEY, String(completedCycles));

    await emailjs.send(
      serviceId,
      templateId,
      {
        to_email: recipientEmail,
        message:
          `Lizzu ya completó la lectura de todos los mensajes disponibles en Nutriterapia (ciclo #${completedCycles}). ` +
          'Es buen momento para agregar nuevos mensajes y versículos.',
        total_messages: String(totalMessagesCount),
      },
      { publicKey }
    );
  } catch {
    // Completamente silencioso para la usuaria
  }
}

/**
 * Construye una sesión de 5 mensajes:
 * - Siempre comienza con el saludo inicial (v1-0)
 * - Prioriza SIEMPRE todos los mensajes nuevos (v2-*) que no han sido vistos
 * - Cuando se acaban los v2-*, continúa con los v1-* no vistos
 * - Al completar TODOS los mensajes disponibles, notifica silenciosamente por EmailJS
 *   y reinicia el ciclo local para volver a mostrar mensajes.
 */
export function prepareSessionPlan(messagesPerRound = 4) {
  const poolV2 = v2Messages;
  const poolV1 = v1Messages.slice(1); // Excluye v1-0 (saludo fijo)
  const totalRotatable = poolV2.length + poolV1.length;

  const seenIds = loadSeenMessageIds();
  const unseenV2 = poolV2.filter((m) => !seenIds.includes(m.id));
  const unseenV1 = poolV1.filter((m) => !seenIds.includes(m.id));

  let selected = [];

  // 1. Tomar primero de los nuevos (v2)
  const shuffledV2 = shuffle(unseenV2);
  selected.push(...shuffledV2.slice(0, messagesPerRound));

  // 2. Si faltan para completar la ronda, tomar de los anteriores (v1)
  if (selected.length < messagesPerRound) {
    const remainingNeeded = messagesPerRound - selected.length;
    const shuffledV1 = shuffle(unseenV1);
    selected.push(...shuffledV1.slice(0, remainingNeeded));
  }

  let nextSeenIds = Array.from(new Set([...seenIds, ...selected.map((m) => m.id)]));
  let shouldNotifyCycle = false;

  // 3. Verificar si con esta ronda o antes de completarla se agotaron TODOS los mensajes
  const remainingAfterSelection =
    poolV2.filter((m) => !nextSeenIds.includes(m.id)).length +
    poolV1.filter((m) => !nextSeenIds.includes(m.id)).length;

  if (selected.length < messagesPerRound) {
    shouldNotifyCycle = true;
    const needed = messagesPerRound - selected.length;
    const freshV2 = shuffle(poolV2).filter((m) => !selected.some((s) => s.id === m.id));
    const freshV1 = shuffle(poolV1).filter((m) => !selected.some((s) => s.id === m.id));
    const refill = [...freshV2, ...freshV1].slice(0, needed);
    selected = [...selected, ...refill];
    nextSeenIds = refill.map((m) => m.id);
  } else if (remainingAfterSelection === 0) {
    shouldNotifyCycle = true;
    nextSeenIds = [];
  }

  return {
    messages: [GREETING_MESSAGE, ...selected],
    nextSeenIds,
    shouldNotifyCycle,
    totalRotatable,
  };
}

export function commitSessionPlan(plan) {
  if (!plan) return;
  saveSeenMessageIds(plan.nextSeenIds);
  if (plan.shouldNotifyCycle) {
    notifyCycleCompletedSilently(plan.totalRotatable);
  }
}

export function buildSessionMessages(messagesPerRound = 4) {
  const plan = prepareSessionPlan(messagesPerRound);
  commitSessionPlan(plan);
  return plan.messages;
}

/**
 * Elige una escena/Nutri 3D diferente por ronda/recarga sin repetir hasta recorrer las 7.
 */
export function pickNextNutriMode(excludeMode = null) {
  let seenModes = [];
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_SCENES_KEY) || '[]');
    if (Array.isArray(raw)) {
      seenModes = raw.filter((m) => NUTRI_MODES.includes(m));
    }
  } catch {
    seenModes = [];
  }

  let available = NUTRI_MODES.filter((m) => !seenModes.includes(m) && m !== excludeMode);
  if (available.length === 0) {
    seenModes = [];
    available = NUTRI_MODES.filter((m) => m !== excludeMode);
  }

  const chosen = available[Math.floor(Math.random() * available.length)] || NUTRI_MODES[0];
  const updatedSeen = Array.from(new Set([...seenModes, chosen]));
  try {
    localStorage.setItem(SEEN_SCENES_KEY, JSON.stringify(updatedSeen));
  } catch {
    // Silencioso
  }
  return chosen;
}

export function getTotalMessagesStats() {
  return {
    total: allMessages.length,
    v1Count: v1Messages.length,
    v2Count: v2Messages.length,
  };
}
