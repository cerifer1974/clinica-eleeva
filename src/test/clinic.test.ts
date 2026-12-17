import { describe, expect, it } from "vitest";
import { concernWhatsappUrl, whatsappUrl } from "@/lib/clinic";

describe("Agendamento da Clínica Eleeva", () => {
  it("usa o número fornecido para o agendamento geral", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/5519996574974");
    expect(url.searchParams.get("text")).toBe("Olá! Gostaria de agendar uma avaliação na Clínica Eleeva.");
  });
  for (const label of ["Manchas", "Acne", "Textura", "Firmeza", "Gordura localizada"]) {
    it(`inclui a queixa ${label} sem prescrever um tratamento`, () => {
      const url = new URL(concernWhatsappUrl(label));
      expect(url.pathname).toBe("/5519996574974");
      expect(url.searchParams.get("text")).toBe(`Olá! Gostaria de agendar uma avaliação na Clínica Eleeva. Minha queixa é: ${label.toLowerCase()}.`);
    });
  }
});
