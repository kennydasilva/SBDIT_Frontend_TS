export const INDICATIVO = "+258";

// Só os 9 dígitos nacionais, a partir de um número escrito, colado ou
// guardado com ou sem indicativo ("+258 84 123 4567", "841234567").
export const digitosNacionais = (valor?: string | null) => {
  const digitos = (valor ?? "").replace(/\D/g, "");
  return (digitos.startsWith("258") && digitos.length > 9 ? digitos.slice(3) : digitos).slice(0, 9);
};

// Forma única "+258841234567", ou "" se não houver dígitos.
export const numeroCompleto = (valor?: string | null) => {
  const digitos = digitosNacionais(valor);
  return digitos ? `${INDICATIVO}${digitos}` : "";
};
