import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Plus, Minus, Menu, X, MapPin } from "lucide-react";
import smiling from "@/assets/eloise-sorrindo.jpg.asset.json";
import portrait from "@/assets/eloise-retrato.jpg.asset.json";
import treatment from "@/assets/atendimento.jpg.asset.json";
import space from "@/assets/espacos.jpg.asset.json";
import skincare from "@/assets/eleeva-skin.jpg.asset.json";
import { concerns, concernWhatsappUrl, whatsappUrl } from "@/lib/clinic";

const description = "Sua pele avaliada antes de qualquer tratamento. Conheça Eloise Besse, o ResetFace e a Clínica Eleeva em Socorro-SP e Bueno Brandão-MG.";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Clínica Eleeva | Cuidado que começa pela sua pele" },
    { name: "description", content: description },
    { property: "og:title", content: "Clínica Eleeva | Cuidado que começa pela sua pele" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Action({ children, href = whatsappUrl(), className = "" }: { children: ReactNode; href?: string; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`action ${className}`}>{children}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
const navigation = [{ href: "#cuidados", label: "Tratamentos" }, { href: "#eloise", label: "Eloise Besse" }, { href: "#clinica", label: "A clínica" }, { href: "#unidades", label: "Unidades" }];
const testimonials = [
  { text: "Amei! E amei nosso papo! Muito obrigada por ser essa excelente profissional, que faz esse trabalho impecável e principalmente por ser esse ser humano incrível de um coração lindo. Que Deus lhe abençoe grandemente! 🙏 😍❤️", author: "Paciente Eleeva" },
  { text: "Elo, um Feedback pra você 😍 Minha pele está uma seda, com aquele protocolo que vc fez pra acne, eu olho e nem acredito rsrs Está hidratada, lisinha, com uma textura gostosa, ameeei muitoooo 😍", author: "Paciente Eleeva" },
  { text: "Elô, foi uma verdadeira transformação! Você me acolheu e devolveu a minha pele. Você só não faz o seu trabalho, você acolhe! Obrigada por devolver a minha pele, tinha esquecido que ela era assim mesmo! 😂 Você é: The best! ❤️", author: "@gigilena68" },
];
const faqs = [
  { question: "Por onde começa o meu tratamento?", answer: "Pela consulta avaliativa. Eloise considera sua queixa, histórico, hábitos e expectativas antes de definir um protocolo individualizado." },
  { question: "A consultoria de skincare pode ser online?", answer: "Sim. A consultoria de skincare está disponível de forma online ou presencial e orienta os produtos, a sequência de uso e os horários para sua rotina." },
  { question: "Qual é o valor do tratamento?", answer: "O valor do tratamento é apresentado após a avaliação personalizada. Entre em contato pelo WhatsApp para conversar sobre o agendamento." },
  { question: "Onde a Clínica Eleeva atende?", answer: "Em Socorro-SP, na Av. Cel. Germano, 228 — Centro, e em Bueno Brandão-MG, na R. Califórnia, 83." },
];
function Index() {
  const [active, setActive] = useState<string>("manchas");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const selected = concerns.find((item) => item.id === active) ?? concerns[0];
  return <>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <header className="site-header">
      <a href="#" className="brand" aria-label="Clínica Eleeva — início"><span className="brand-name">eleeva<span className="brand-dot">.</span></span><span className="brand-subtitle">Clínica de estética</span></a>
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions"><Action className="header-booking">Agendar</Action>{hydrated && <button className="menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>}</div>
      {menuOpen && <nav className="mobile-nav" aria-label="Navegação no celular">{navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
    </header>
    <main id="conteudo">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><div className="hero-location"><span />Socorro, SP & Bueno Brandão, MG</div><h1 id="hero-title">Sua pele avaliada antes de qualquer tratamento</h1><p>Com Eloise Besse, o cuidado começa por entender você. Conheça o ResetFace e uma abordagem individualizada para a sua pele.</p><Action>Agendar minha avaliação</Action><div className="hero-note">Cada pele tem sua história. O cuidado também.</div></div>
        <div className="hero-image"><img src={smiling.url} alt="Eloise Besse sorrindo, com a linha Eleeva Skin" fetchPriority="high" /><div className="hero-caption"><span>Eloise Besse</span><span>Esteticista & cosmetóloga</span></div></div>
        <a href="#cuidados" className="discover">Conheça o seu cuidado <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
      <section id="cuidados" className="section concerns-section">
        <div className="section-intro"><h2>O que incomoda<br />na sua pele?</h2><p>Não existe uma resposta igual para todo mundo. Selecione o que você gostaria de cuidar e conheça as possibilidades para conversar na sua avaliação.</p></div>
        <div className="concern-layout">
          <div className="concern-options" role="group" aria-label="O que incomoda na sua pele?">
            {concerns.map((item) => <button key={item.id} aria-label={item.label} aria-pressed={active === item.id} aria-controls="concern-detail" onClick={() => setActive(item.id)}>
              <span className="concern-arrow"><ArrowRight size={18} aria-hidden="true" /></span>
              <span className="concern-card-title">{item.label}</span>
              <span className="concern-card-description">Possibilidade para avaliar:<br />{item.treatment}</span>
            </button>)}
          </div>
          <div className="concern-detail" id="concern-detail" aria-live="polite">
            <div className="concern-detail-copy"><span className="detail-context">Um ponto de partida para a sua avaliação</span><h3>{selected.treatment}</h3><p>{selected.description}</p><small>A indicação de qualquer tratamento depende de uma avaliação individual.</small></div>
            <Action href={concernWhatsappUrl(selected.label)}>Conversar sobre {selected.label.toLowerCase()}</Action>
          </div>
        </div>
      </section>
      <section id="resetface" className="reset-section section"><div className="reset-image"><img src={treatment.url} alt="Eloise realizando um atendimento facial na clínica" loading="lazy" /></div><div className="reset-copy"><h2>ResetFace.<br />O cuidado vai além<br />da superfície.</h2><p>Um protocolo de estética regenerativa que respeita a individualidade da sua pele. Antes da aplicação, vem a escuta. Depois, um cuidado pensado para você.</p><ol className="steps"><li><span>01</span><div><h3>Avaliar antes de tratar</h3><p>Conhecer sua pele, seu histórico e o que você deseja cuidar.</p></div></li><li><span>02</span><div><h3>Personalizar o protocolo</h3><p>Definir os cuidados e ativos regenerativos de acordo com a avaliação.</p></div></li><li><span>03</span><div><h3>Acompanhar a sua pele</h3><p>Observar a resposta progressiva, respeitando o tempo de cada pele.</p></div></li></ol><Action href={whatsappUrl("Olá! Gostaria de agendar uma avaliação para conhecer o ResetFace na Clínica Eleeva.")}>Conhecer o ResetFace</Action></div></section>
      <section id="eloise" className="section about-section"><div className="about-copy"><h2>Conhecimento técnico.<br />Um olhar humano.</h2><p className="about-lead">Prazer, Eloise Besse.</p><p>Sou esteticista e cosmetóloga, com mais de 10 anos dedicados à estética regenerativa. Meu trabalho começa por entender a sua pele e construir um cuidado que respeite a sua individualidade.</p><p>Fundadora da Clínica Eleeva e criadora da Eleeva Skin, atuo com ResetFace e gerenciamento de pele, com protocolos personalizados.</p><a className="text-link" href="https://www.instagram.com/dra.elo_besse/" target="_blank" rel="noopener noreferrer">Conheça meu dia a dia <ArrowUpRight size={18} /></a></div><div className="about-image"><img src={portrait.url} alt="Retrato de Eloise Besse" loading="lazy" /><span className="portrait-label">Eloise Besse</span></div></section>
      <section id="clinica" className="space-section"><div className="section section-intro"><h2>Um espaço para<br />se sentir à vontade.</h2><p>Um ambiente acolhedor, onde o cuidado está também nos detalhes. Conheça um pouco da Clínica Eleeva.</p></div><div className="space-gallery" aria-label="Fotos do espaço da Clínica Eleeva">{[0, 1, 2].map((index) => <div className={`space-photo space-photo-${index}`} key={index}><img src={space.url} alt={["Sala de atendimento da Clínica Eleeva", "Detalhes do espaço de acolhimento", "Área de espera da Clínica Eleeva"][index]} loading="lazy" /></div>)}</div></section>
      <section className="section testimonials-section"><div className="section-intro"><h2>Quem vive o cuidado,<br />conta a experiência.</h2><p>Relatos de pacientes, publicados no site da Clínica Eleeva.</p></div><div className="testimonials-grid">{testimonials.map((item, index) => <figure key={index}><span className="quote-mark" aria-hidden="true">“</span><blockquote>{item.text}</blockquote><figcaption><span className="testimonial-line" />{item.author}</figcaption></figure>)}</div></section>
      <section id="skincare" className="skincare-section"><div className="skincare-image"><img src={skincare.url} alt="Eloise apresentando os cuidados Eleeva Skin" loading="lazy" /></div><div className="skincare-copy"><h2>O cuidado continua.<br />Na sua rotina.</h2><p>A consultoria de skincare e a Eleeva Skin se encontram em um mesmo propósito: tornar o cuidado diário mais adequado à sua pele.</p><div className="skincare-detail"><h3>Uma rotina que faz sentido para você</h3><p>Na consultoria, online ou presencial, você recebe orientação sobre produtos, sequência de uso e horários. A Eleeva Skin é a linha criada por Eloise para complementar o cuidado em casa.</p></div><Action href={whatsappUrl("Olá! Gostaria de saber mais sobre a consultoria de skincare da Clínica Eleeva.")}>Agendar minha consultoria</Action><a className="text-link" href="https://eleevaskin-store.netlify.app/" target="_blank" rel="noopener noreferrer">Conhecer a Eleeva Skin <ArrowUpRight size={18} /></a></div></section>
      <section id="unidades" className="section locations-section"><div className="section-intro"><h2>Seu cuidado,<br />mais perto de você.</h2><p>Duas cidades. A mesma atenção a cada pele.</p></div><div className="locations-grid"><article><MapPin size={23} aria-hidden="true" /><h3>Socorro <span>SP</span></h3><p>Av. Cel. Germano, 228 — Centro<br />Socorro - SP, 13960-000</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Av.+Cel.+Germano+228+Socorro+SP" target="_blank" rel="noopener noreferrer">Ver unidade de Socorro no mapa <ArrowUpRight size={18} /></a></article><article><MapPin size={23} aria-hidden="true" /><h3>Bueno Brandão <span>MG</span></h3><p>R. Califórnia, 83<br />Bueno Brandão - MG, 37578-000</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Rua+California+83+Bueno+Brandao+MG" target="_blank" rel="noopener noreferrer">Ver unidade de Bueno Brandão no mapa <ArrowUpRight size={18} /></a></article></div></section>
      <section className="section faq-section"><h2>Antes de agendar,<br />tire suas dúvidas.</h2><div className="faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<Plus className="faq-plus" size={20} aria-hidden="true" /><Minus className="faq-minus" size={20} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></section>
      <section className="final-section"><div><h2>Vamos começar<br />pela sua pele?</h2><p>Agende sua avaliação e converse com Eloise<br className="desktop-break" /> sobre um cuidado pensado para você.</p></div><Action>Agendar pelo WhatsApp</Action></section>
    </main>
    <footer className="site-footer"><a className="brand" href="#" aria-label="Clínica Eleeva — voltar ao início"><span className="brand-name">eleeva<span className="brand-dot">.</span></span><span className="brand-subtitle">Clínica de estética</span></a><p>Eloise Besse · Esteticista & cosmetóloga<br />Socorro, SP · Bueno Brandão, MG</p><a className="text-link" href="https://www.instagram.com/dra.elo_besse/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={17} /></a><div className="footer-bottom"><span>© {new Date().getFullYear()} Clínica Eleeva</span><span>Cuidado individual. Beleza com propósito.</span></div></footer>
  </>;
}
