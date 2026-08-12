export const site = {
  name: "Coopstar Express",
  tagline: "Moto Frete & Delivery 24h",
  phone: "(11) 5052-3563",
  phone2: "(11) 5051-4442",
  phoneRaw: "+551150523563",
  phone2Raw: "+551150514442",
  email: "coopstar_express@hotmail.com",
  address: "Av. Jurucê, 898 — Moema, São Paulo - SP",
  cep: "04080-013",
  hours: "24 horas — Segunda a Segunda",
  mapsEmbed:
    "https://maps.google.com/maps?q=Av.+Juruc%C3%AA,+898,+Moema,+S%C3%A3o+Paulo,+SP&hl=pt-BR&z=15&ie=UTF8&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Av.+Juruc%C3%AA,+898,+Moema,+S%C3%A3o+Paulo,+SP",
} as const;

export const stats = [
  { value: "9+", label: "anos de mercado" },
  { value: "24h", label: "todos os dias" },
  { value: "2", label: "regionais atendidas" },
  { value: "100%", label: "foco em agilidade" },
] as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export const services: Service[] = [
  {
    id: "moto-frete",
    title: "Moto Frete",
    description:
      "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade, incluindo serviços bancários, cartórios, despachos e retiradas em aeroportos.",
    image: "/assets/fotos/img1.webp",
    tags: ["Bancos", "Cartórios", "Despachos", "Aeroportos"],
  },
  {
    id: "delivery",
    title: "Delivery para Empresas",
    description:
      "Grande volume de documentos ou encomendas leves? Implantamos um serviço de delivery com o melhor custo-benefício para o seu negócio.",
    image: "/assets/fotos/img2.webp",
    tags: ["Farmácias", "Pizzarias", "Restaurantes", "Auto Peças"],
  },
  {
    id: "fora-capital",
    title: "Fora da Capital",
    description:
      "Atendimento especializado em toda a Grande São Paulo, com tabela própria para serviços fora da capital. Solicite os valores com nosso representante.",
    image: "/assets/fotos/img3.webp",
    tags: ["Grande SP", "Cidades próximas", "Tabela especial"],
  },
] as const;

export const steps = [
  {
    number: "01",
    title: "Cadastro",
    description:
      "Faça seu cadastro rápido e desbloqueie preços exclusivos para sua empresa.",
  },
  {
    number: "02",
    title: "Agendamento",
    description:
      "Solicite sua entrega com hora marcada — funcionamos 24h, todos os dias.",
  },
  {
    number: "03",
    title: "Coleta",
    description:
      "Um motociclista parceiro vai até você para coletar o volume no horário combinado.",
  },
  {
    number: "04",
    title: "Entrega",
    description:
      "Seu documento ou encomenda chega rápido e seguro, com confirmação de entrega.",
  },
] as const;

export type FaqItem = { q: string; a: string };

export const faqs: FaqItem[] = [
  {
    q: "Qual a área de atendimento?",
    a: "Atendemos São Paulo (Capital) e Grande São Paulo. Para serviços fora da capital, temos tabela própria e atendimento especializado.",
  },
  {
    q: "O serviço funciona 24 horas?",
    a: "Sim! Funcionamos 24 horas, de segunda a segunda, com agendamento por hora marcada para sua conveniência.",
  },
  {
    q: "Preciso fazer cadastro para solicitar uma entrega?",
    a: "Recomendamos o cadastro para liberar condições especiais e agilizar seus pedidos. Você também pode falar diretamente com um representante.",
  },
  {
    q: "Quais tipos de volume vocês transportam?",
    a: "Documentos, encomendas leves e pequenos volumes, incluindo serviços bancários, cartórios, despachos e retiradas em aeroportos.",
  },
  {
    q: "O delivery pode ser implantado na minha empresa?",
    a: "Sim. Se sua empresa tem grande volume de documentos ou encomendas leves, implantamos um serviço de delivery com o melhor custo-benefício.",
  },
  {
    q: "Como recebo os valores do serviço?",
    a: "Solicite nossa tabela de preços pelo formulário de contato ou pelos telefones (11) 5052-3563 / 5051-4442.",
  },
] as const;
