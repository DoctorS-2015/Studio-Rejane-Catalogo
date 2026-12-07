import type { BookingDraft, BookingResult, BusinessConfig, Professional, Service } from "@/types/domain";

export interface BookingAdapter {
  requestBooking(draft: BookingDraft, context: { business: BusinessConfig; service: Service; professional: Professional }): Promise<BookingResult>;
}

export function buildWhatsAppUrl(business: BusinessConfig, message: string) {
  const number = business.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function buildMessage(draft: BookingDraft, business: BusinessConfig, service: Service, professional: Professional) {
  return [
    `Olá! Gostaria de solicitar um horário na ${business.businessName}.`,
    "",
    `Serviço: ${service.name}`,
    `Profissional: ${professional.name}`,
    `Data desejada: ${draft.date}`,
    `Horário desejado: ${draft.time}`,
    `Nome: ${draft.name}`,
    `WhatsApp: ${draft.whatsapp}`,
    draft.email ? `E-mail: ${draft.email}` : "E-mail: não informado",
    "",
    "Observação: esta é uma solicitação e aguarda confirmação da equipe."
  ].join("\n");
}

export const demoBookingAdapter: BookingAdapter = {
  async requestBooking(draft, { business, service, professional }) {
    if (!business.contact.whatsapp) {
      return { status: "error", message: "Configure um número de WhatsApp antes de utilizar este canal." };
    }

    const message = buildMessage(draft, business, service, professional);
    return {
      status: "success",
      message: "Sua solicitação foi organizada. Revise os dados no WhatsApp e aguarde a confirmação da equipe.",
      whatsappUrl: buildWhatsAppUrl(business, message)
    };
  }
};
