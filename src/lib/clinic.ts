const getWhatsAppNumber = () => import.meta.env.VITE_WHATSAPP_NUMBER ?? "5519996574974";

export function whatsappUrl(message = "Olá! Gostaria de agendar uma avaliação na Clínica Eleeva.") {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}
export const concerns = [
  { id: "manchas", label: "Manchas", treatment: "ResetFace", description: "Manchas solares e melasma controlado estão entre as condições abordadas pelo ResetFace. A avaliação define se o protocolo é adequado à sua pele." },
  { id: "acne", label: "Acne", treatment: "Avaliação individual da pele", description: "Acne ativa e marcas de acne precisam de cuidados diferentes. O ResetFace contempla sequelas de acne; o protocolo para acne ativa é definido na avaliação [confirmar]." },
  { id: "textura", label: "Textura", treatment: "ResetFace e Dermomicro", description: "O ResetFace aborda textura irregular e poros dilatados. O Dermomicro utiliza microagulhamento para estímulo de colágeno e regeneração. A escolha começa pela avaliação." },
  { id: "firmeza", label: "Firmeza", treatment: "ResetFace", description: "O ResetFace contempla flacidez e alterações na qualidade da pele, com um protocolo individualizado. A indicação depende da avaliação profissional." },
  { id: "gordura", label: "Gordura localizada", treatment: "Criolipólise", description: "A clínica oferece criolipólise para gordura localizada. Converse com Eloise para avaliar a possibilidade de tratamento para o seu caso." },
] as const;
export function concernWhatsappUrl(label: string) {
  return whatsappUrl(`Olá! Gostaria de agendar uma avaliação na Clínica Eleeva. Minha queixa é: ${label.toLowerCase()}.`);
}
