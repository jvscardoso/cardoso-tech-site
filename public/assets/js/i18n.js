(function () {
  const dict = {
    pt: {
      "meta.home": "Cardoso Tech Solutions | Software sob medida",
      "meta.privacy": "Política de Privacidade | Cardoso Tech Solutions",

      "nav.services": "Serviços",
      "nav.products": "Produtos",
      "nav.process": "Processo",
      "nav.contact": "Contato",

      "hero.title": "Seu software.<br>Sua marca.",
      "hero.lead": "A Cardoso Tech cria plataformas SaaS white label que empresas e parceiros oferecem com o próprio nome. Também desenvolvemos software sob medida e aplicações web para negócios que querem crescer com tecnologia confiável.",
      "hero.cta1": "Fale com a gente",
      "hero.cta2": "Conheça nossos produtos",

      "demo.new": "Novo agendamento",
      "demo.nav1": "Agenda",
      "demo.nav2": "Pacientes",
      "demo.nav3": "Financeiro",
      "demo.nav4": "Relatórios",
      "demo.today": "Agenda de hoje",
      "demo.t1": "Consulta",
      "demo.t2": "Retorno",
      "demo.t3": "Avaliação",
      "demo.ok": "Confirmado",
      "demo.wait": "Aguardando",
      "demo.label": "Teste: digite o nome do seu negócio e escolha uma cor.",
      "demo.ph": "Nome do seu negócio",
      "demo.colors": "Cor da marca",
      "demo.hint": "O resto da página também passa a usar a sua cor.",

      "services.title": "Do conceito ao produto em produção",
      "services.lead": "Atuamos de ponta a ponta: entendemos o problema, desenhamos a solução e entregamos software pronto para uso real.",
      "services.s1.t": "Software sob medida",
      "services.s1.d": "Sistemas desenvolvidos para o fluxo exato do seu negócio, sem adaptações forçadas.",
      "services.s2.t": "Aplicações web",
      "services.s2.d": "Sites, landing pages e plataformas web rápidas, responsivas e otimizadas para conversão.",
      "services.s3.t": "Produtos white label",
      "services.s3.d": "Plataformas SaaS prontas para você oferecer com a sua marca, domínio e identidade visual, sem desenvolver do zero.",
      "services.s4.t": "Cloud & DevOps",
      "services.s4.d": "Arquitetura em nuvem, CI/CD e monitoramento para aplicações estáveis e escaláveis.",

      "products.title": "Nossos produtos",
      "products.lead": "Produtos SaaS prontos para escalar e disponíveis em white label: sua marca, suas cores, seu domínio, com a nossa tecnologia por trás.",
      "products.tag.soon": "Em desenvolvimento",
      "products.tag.live": "Entregue",
      "products.tag.wl": "white label",
      "products.tag.online": "No ar",
      "products.p1.alt": "Painel do Bem te Vi Saúde com agenda do dia, recebimentos e calendário",
      "products.visit": "Ver em",
      "products.more": "Mais produtos",
      "products.p5.s": "Loja virtual e PDV com o mesmo estoque, na marca do lojista.",
      "products.p3.s": "Cardápio por QR Code, pedidos, mesas e estoque num só sistema.",
      "products.p4.s": "Venda de ingressos online e check-in por QR Code na portaria.",
      "products.p2.s": "Sites rápidos e sob medida, com contato direto pelo WhatsApp.",
      "products.p5.t": "Gestão de lojas & loja virtual",
      "products.p5.d": "Plataforma para lojistas venderem no balcão e na internet com o mesmo estoque. A loja virtual roda no domínio e com a identidade do lojista, os pedidos online e as vendas do PDV caem no mesmo painel, e o estoque se atualiza sozinho em todos os canais.",
      "products.p5.f1": "Loja virtual com domínio próprio",
      "products.p5.f2": "PDV para a loja física",
      "products.p5.f3": "Estoque unificado entre canais",
      "products.p5.f4": "Pagamentos, frete e cupons",
      "products.p5.ideal": "lojas de moda, calçados, cosméticos, presentes e eletrônicos, além de agências e parceiros que querem oferecer e-commerce com a própria marca.",
      "products.ideal": "Ideal para:",
      "products.p1.ideal": "clínicas médicas, odontológicas, de estética, fisioterapia e psicologia, além de redes e franquias.",
      "products.p3.ideal": "restaurantes, bares, lanchonetes, food trucks e redes de franquias de alimentação.",
      "products.p4.ideal": "produtores de eventos, casas de show, organizadores de festas, congressos e ticketeiras regionais.",
      "products.p2.ideal": "profissionais liberais, prestadores de serviço e pequenos negócios.",
      "products.p1.t": "SaaS de gestão de clínicas",
      "products.p1.d": "Plataforma completa para clínicas e consultórios organizarem agenda, pacientes e finanças em um só lugar, acessível de qualquer dispositivo. Reduz faltas com confirmações automáticas, centraliza o histórico de cada paciente e dá ao gestor uma visão clara do faturamento.",
      "products.p1.f1": "Agenda online e confirmação automática",
      "products.p1.f2": "Prontuário eletrônico do paciente",
      "products.p1.f3": "Controle financeiro e relatórios",
      "products.p1.f4": "Multiusuário com controle de acesso",
      "products.p2.t": "Landing pages & sites institucionais",
      "products.p2.d": "Páginas modernas e de alta performance para profissionais e pequenos negócios apresentarem seus serviços e captarem clientes. Design sob medida, publicação na nuvem e contato direto pelo WhatsApp.",
      "products.p2.f1": "Design responsivo",
      "products.p2.f2": "SEO e carregamento rápido",
      "products.p2.f3": "Integração com WhatsApp",
      "products.p3.t": "Gestão de restaurantes & cardápio online",
      "products.p3.d": "Sistema para restaurantes, bares e lanchonetes controlarem pedidos, mesas e estoque, com cardápio digital acessível por QR Code. O cliente faz o pedido pelo celular, a cozinha recebe na hora e o caixa fecha sem retrabalho.",
      "products.p3.f1": "Cardápio digital via QR Code",
      "products.p3.f2": "Pedidos por mesa, balcão e delivery",
      "products.p3.f3": "Controle de estoque e caixa",
      "products.p3.f4": "Relatórios de vendas",
      "products.p4.t": "Gestão de eventos & venda de ingressos",
      "products.p4.d": "Plataforma para produtores criarem eventos, venderem ingressos online e controlarem o acesso do público no dia. Do lançamento do primeiro lote ao check-in na portaria, tudo acompanhado em um único painel.",
      "products.p4.f1": "Página do evento e venda online",
      "products.p4.f2": "Lotes e tipos de ingresso",
      "products.p4.f3": "Check-in por QR Code",
      "products.p4.f4": "Painel de vendas em tempo real",

      "process.title": "Um processo simples e transparente",
      "process.s1.t": "Descoberta",
      "process.s1.d": "Entendemos o seu negócio, objetivos e usuários.",
      "process.s2.t": "Design",
      "process.s2.d": "Prototipamos a solução e validamos antes de codar.",
      "process.s3.t": "Desenvolvimento",
      "process.s3.d": "Entregas incrementais com qualidade e testes.",
      "process.s4.t": "Lançamento & suporte",
      "process.s4.d": "Publicamos na nuvem e acompanhamos a evolução.",

      "contact.title": "Vamos tirar seu projeto do papel?",
      "contact.lead": "Conte sua ideia. Respondemos rapidamente com os próximos passos.",

      "footer.rights": "Todos os direitos reservados.",
      "footer.privacy": "Política de Privacidade",

      "privacy.back": "Voltar ao início",
      "privacy.title": "Política de Privacidade",
      "privacy.updated": "Última atualização: outubro de 2026",
      "privacy.intro": "Esta política descreve como a Cardoso Tech Solutions LTDA (CNPJ 62.015.820/0001-04) trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).",
      "privacy.h1": "1. Dados coletados",
      "privacy.p1": "Este site não utiliza formulários, cookies de rastreamento ou ferramentas de publicidade. Coletamos apenas os dados que você nos envia voluntariamente ao entrar em contato por e-mail ou WhatsApp, como nome, telefone, e-mail e o conteúdo da mensagem.",
      "privacy.h2": "2. Finalidade",
      "privacy.p2": "Os dados são usados exclusivamente para responder ao seu contato, elaborar propostas comerciais e prestar os serviços contratados.",
      "privacy.h3": "3. Compartilhamento",
      "privacy.p3": "Não vendemos nem compartilhamos seus dados com terceiros, exceto quando necessário para cumprir obrigações legais ou com provedores de infraestrutura que nos auxiliam na prestação dos serviços.",
      "privacy.h4": "4. Seus direitos",
      "privacy.p4": "Você pode, a qualquer momento, solicitar acesso, correção ou exclusão dos seus dados pessoais, bem como revogar seu consentimento, entrando em contato pelos canais abaixo.",
      "privacy.h5": "5. Contato",
      "privacy.p5": "Dúvidas sobre esta política:"
    },
    en: {
      "meta.home": "Cardoso Tech Solutions | Custom Software Development",
      "meta.privacy": "Privacy Policy | Cardoso Tech Solutions",

      "nav.services": "Services",
      "nav.products": "Products",
      "nav.process": "Process",
      "nav.contact": "Contact",

      "hero.title": "Your software.<br>Your brand.",
      "hero.lead": "Cardoso Tech builds white label SaaS platforms that companies and partners offer under their own name. We also develop custom software and web applications for businesses that want to grow with reliable technology.",
      "hero.cta1": "Get in touch",
      "hero.cta2": "See our products",

      "demo.new": "New appointment",
      "demo.nav1": "Schedule",
      "demo.nav2": "Patients",
      "demo.nav3": "Billing",
      "demo.nav4": "Reports",
      "demo.today": "Today's schedule",
      "demo.t1": "Consultation",
      "demo.t2": "Follow-up",
      "demo.t3": "Assessment",
      "demo.ok": "Confirmed",
      "demo.wait": "Pending",
      "demo.label": "Try it: type your business name and pick a color.",
      "demo.ph": "Your business name",
      "demo.colors": "Brand color",
      "demo.hint": "The rest of the page switches to your color too.",

      "services.title": "From concept to production",
      "services.lead": "We work end to end: we understand the problem, design the solution and ship software ready for real-world use.",
      "services.s1.t": "Custom software",
      "services.s1.d": "Systems built around your exact business workflow, with no forced workarounds.",
      "services.s2.t": "Web applications",
      "services.s2.d": "Fast, responsive websites, landing pages and web platforms optimized for conversion.",
      "services.s3.t": "White label products",
      "services.s3.d": "Ready-made SaaS platforms you can offer under your own brand, domain and visual identity, without building from scratch.",
      "services.s4.t": "Cloud & DevOps",
      "services.s4.d": "Cloud architecture, CI/CD and monitoring for stable, scalable applications.",

      "products.title": "Our Products",
      "products.lead": "SaaS products built to scale and available as white label: your brand, your colors, your domain, powered by our technology.",
      "products.tag.soon": "In development",
      "products.tag.live": "Delivered",
      "products.tag.wl": "white label",
      "products.tag.online": "Live",
      "products.p1.alt": "Bem te Vi Saúde dashboard showing today's schedule, payments and calendar",
      "products.visit": "Visit",
      "products.more": "More products",
      "products.p5.s": "Online store and point of sale sharing one inventory, under the retailer's brand.",
      "products.p3.s": "QR code menu, orders, tables and inventory in one system.",
      "products.p4.s": "Online ticket sales and QR code check-in at the door.",
      "products.p2.s": "Fast, custom-built websites with direct WhatsApp contact.",
      "products.p5.t": "Retail management & online store",
      "products.p5.d": "A platform for retailers to sell in store and online from the same inventory. The online store runs on the retailer's own domain and branding, online orders and point-of-sale transactions land in the same dashboard, and stock updates automatically across every channel.",
      "products.p5.f1": "Online store on your own domain",
      "products.p5.f2": "Point of sale for the physical store",
      "products.p5.f3": "Inventory synced across channels",
      "products.p5.f4": "Payments, shipping and coupons",
      "products.p5.ideal": "fashion, footwear, cosmetics, gift and electronics stores, as well as agencies and partners that want to offer e-commerce under their own brand.",
      "products.ideal": "Ideal for:",
      "products.p1.ideal": "medical, dental, aesthetic, physiotherapy and psychology clinics, as well as clinic chains and franchises.",
      "products.p3.ideal": "restaurants, bars, cafés, food trucks and food franchise chains.",
      "products.p4.ideal": "event producers, concert venues, party organizers, conferences and regional ticketing companies.",
      "products.p2.ideal": "independent professionals, service providers and small businesses.",
      "products.p1.t": "Clinic management SaaS",
      "products.p1.d": "An all-in-one platform for clinics and private practices to manage scheduling, patients and finances, accessible from any device. It reduces no-shows with automatic confirmations, centralizes each patient's history and gives managers a clear view of revenue.",
      "products.p1.f1": "Online scheduling with automatic confirmations",
      "products.p1.f2": "Electronic patient records",
      "products.p1.f3": "Financial management and reports",
      "products.p1.f4": "Multi-user with role-based access",
      "products.p2.t": "Landing pages & business websites",
      "products.p2.d": "Modern, high-performance pages that help professionals and small businesses showcase their services and win clients. Custom design, cloud hosting and direct contact via WhatsApp.",
      "products.p2.f1": "Responsive design",
      "products.p2.f2": "SEO and fast loading",
      "products.p2.f3": "WhatsApp integration",
      "products.p3.t": "Restaurant management & online menu",
      "products.p3.d": "A system for restaurants, bars and cafés to manage orders, tables and inventory, with a digital menu accessible via QR code. Customers order from their phones, the kitchen gets it instantly and the register closes without rework.",
      "products.p3.f1": "QR code digital menu",
      "products.p3.f2": "Dine-in, counter and delivery orders",
      "products.p3.f3": "Inventory and cash management",
      "products.p3.f4": "Sales reports",
      "products.p4.t": "Event management & ticketing",
      "products.p4.d": "A platform for organizers to create events, sell tickets online and manage attendee check-in on the day. From the first ticket batch to door check-in, everything is tracked in a single dashboard.",
      "products.p4.f1": "Event page and online sales",
      "products.p4.f2": "Ticket tiers and batches",
      "products.p4.f3": "QR code check-in",
      "products.p4.f4": "Real-time sales dashboard",

      "process.title": "A simple, transparent process",
      "process.s1.t": "Discovery",
      "process.s1.d": "We learn about your business, goals and users.",
      "process.s2.t": "Design",
      "process.s2.d": "We prototype and validate the solution before coding.",
      "process.s3.t": "Development",
      "process.s3.d": "Incremental deliveries with quality and testing.",
      "process.s4.t": "Launch & support",
      "process.s4.d": "We deploy to the cloud and keep evolving with you.",

      "contact.title": "Ready to bring your project to life?",
      "contact.lead": "Tell us your idea. We'll get back to you quickly with next steps.",

      "footer.rights": "All rights reserved.",
      "footer.privacy": "Privacy Policy",

      "privacy.back": "Back to home",
      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: October 2026",
      "privacy.intro": "This policy describes how Cardoso Tech Solutions LTDA (Brazilian company registration CNPJ 62.015.820/0001-04) handles personal data, in accordance with Brazil's General Data Protection Law (Law No. 13,709/2018 – LGPD).",
      "privacy.h1": "1. Data we collect",
      "privacy.p1": "This website does not use forms, tracking cookies or advertising tools. We only collect the data you voluntarily send us when contacting us by email or WhatsApp, such as your name, phone number, email address and message content.",
      "privacy.h2": "2. Purpose",
      "privacy.p2": "Your data is used solely to reply to your inquiry, prepare commercial proposals and deliver contracted services.",
      "privacy.h3": "3. Sharing",
      "privacy.p3": "We do not sell or share your data with third parties, except when required to comply with legal obligations or with infrastructure providers that help us deliver our services.",
      "privacy.h4": "4. Your rights",
      "privacy.p4": "You may at any time request access to, correction or deletion of your personal data, or withdraw your consent, by contacting us through the channel below.",
      "privacy.h5": "5. Contact",
      "privacy.p5": "Questions about this policy:"
    }
  };

  const STORAGE_KEY = "ct-lang";

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && dict[saved]) return saved;
    } catch (e) {}
    return (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
  }

  function apply(lang) {
    const t = dict[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t[document.body.dataset.page === "privacy" ? "meta.privacy" : "meta.home"];

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = t[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const v = t[el.dataset.i18nHtml];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      const v = t[el.dataset.i18nPh];
      if (v !== undefined) el.placeholder = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const v = t[el.dataset.i18nAlt];
      if (v !== undefined) el.alt = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const v = t[el.dataset.i18nAria];
      if (v !== undefined) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll(".lang-switch button").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  document.querySelectorAll(".lang-switch button").forEach(b => {
    b.addEventListener("click", () => apply(b.dataset.lang));
  });

  apply(getInitialLang());

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
