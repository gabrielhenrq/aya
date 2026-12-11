/** Aceita e-mail ou telefone com DDD, com ou sem pontuação. */
export const isContact = (value: string) => /^\S+@\S+\.\S+$/.test(value.trim()) || /^\d{10,13}$/.test(value.replace(/[\s()+.-]/g, ""));
