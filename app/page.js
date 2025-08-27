'use client';
import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    // Ensure we are in the browser
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const btn = document.querySelector('.theme-toggle');
    const key = 'theme';

    // Determine initial theme: saved pref or system
    const prefersDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
    const initial = saved || (prefersDark ? 'dark' : 'light');

    root.setAttribute('data-theme', initial);
    updateIcon(initial);

    function handleClick() {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { window.localStorage.setItem(key, next); } catch (_) {}
      updateIcon(next);
    }

    function updateIcon(theme){
      if (!btn) return;
      const i = btn.querySelector('i');
      if (!i) return;
      i.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    btn && btn.addEventListener('click', handleClick);
    return () => { btn && btn.removeEventListener('click', handleClick); };
  }, []);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo">&lt;Josué Santos/&gt;</div>
          <div className="subtitle">Backend Developer</div>
          <nav className="social-links">
            <a href="https://www.linkedin.com/in/josu%C3%A9-s-67066311b/" target="_blank" aria-label="LinkedIn" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com/josue12322" target="_blank" aria-label="GitHub" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:johsan218k@gmail.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </nav>
          <button className="theme-toggle" aria-label="Alternar tema" title="Alternar tema">
            <i className="fas fa-moon"></i>
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                Olá <span className="wave">👋</span>, meu nome é <span className="highlight">Josué Santos</span>
              </h1>
              <p className="tagline">e transformo ideias em soluções de tecnologia.</p>
              <p className="description">
                Desenvolvedor Backend Java especializado em aplicações distribuídas de alta performance e escalabilidade. Atualmente trabalhando com Java + Spring Boot, Azure Cloud, Kafka e muito mais.
              </p>
              <div className="hero-buttons">
                <a href="https://linkedin.com" target="_blank" className="btn primary" rel="noreferrer">
                  <i className="fas fa-external-link-alt"></i> Conectar no LinkedIn
                </a>
                <a href="#tech-stack" className="btn secondary">Ver Tecnologias</a>
              </div>
            </div>
            <div className="hero-avatar">
              <div className="avatar-circle"  aria-label="Foto de perfil de Josué Santos" role="img" style={{ '--avatar-url': "url('/imagens/foto_fundo.jpg')" }}></div>
            </div>
          </div>
        </div>
      </section>

      <section id="tech-stack" className="tech-stack">
        <div className="container">
          <h2>Minha Tech Stack</h2>
          <p className="subtitle">Tecnologias que tenho trabalhado recentemente</p>
          <div className="tech-grid">
            <div className="tech-item">
              <span className="icon">☕</span>
              <h3>Java</h3>
              <p>Linguagem principal para desenvolvimento backend</p>
            </div>
            <div className="tech-item">
              <span className="icon">🌱</span>
              <h3>Spring Boot</h3>
              <p>Framework para aplicações Java</p>
            </div>
            <div className="tech-item">
              <span className="icon">📨</span>
              <h3>Apache Kafka</h3>
              <p>Plataforma de streaming de dados</p>
            </div>
            <div className="tech-item">
              <span className="icon">🐘</span>
              <h3>PostgreSQL</h3>
              <p>Banco de dados relacional</p>
            </div>
            <div className="tech-item">
              <span className="icon">🍃</span>
              <h3>MongoDB</h3>
              <p>Banco de dados NoSQL</p>
            </div>
            <div className="tech-item">
              <span className="icon">🐬</span>
              <h3>MySQL</h3>
              <p>Sistema de gerenciamento de banco de dados</p>
            </div>
            <div className="tech-item">
              <span className="icon">🐳</span>
              <h3>Docker</h3>
              <p>Containerização de aplicações</p>
            </div>
            <div className="tech-item">
              <span className="icon">📝</span>
              <h3>Git</h3>
              <p>Controle de versão</p>
            </div>
            <div className="tech-item">
              <span className="icon">☁️</span>
              <h3>Azure Cloud</h3>
              <p>Plataforma de nuvem da Microsoft</p>
            </div>
            <div className="tech-item">
              <span className="icon">💡</span>
              <h3>IntelliJ IDEA</h3>
              <p>IDE para desenvolvimento Java</p>
            </div>
            <div className="tech-item">
              <span className="icon">💻</span>
              <h3>VS Code</h3>
              <p>Editor de código</p>
            </div>
            <div className="tech-item">
              <span className="icon">🗃️</span>
              <h3>DataGrip</h3>
              <p>IDE para bancos de dados</p>
            </div>
          </div>
        </div>
      </section>

      <section className="experience">
        <div className="container">
          <h2>Experiência Profissional</h2>
          <p className="subtitle">Minha trajetória no desenvolvimento de software</p>

          <div className="experience-item">
            <h3>Desenvolvedor Backend</h3>
            <h4>Pulse Software - Grupo Mateus</h4>
            <p className="details">
              <i className="far fa-calendar-alt"></i> Jan 2023 - Presente (2 anos 8 meses) <i className="fas fa-map-marker-alt"></i> São Luís, MA
            </p>
            <p className="description">
              Atuação como desenvolvedor backend pleno em times ágeis, responsável pelo desenvolvimento, manutenção e evolução de aplicações distribuídas com foco em performance, segurança e escalabilidade. Forte atuação com Java + Spring Boot, Azure Cloud, bancos relacionais e não relacionais, além de mensageria via Kafka e testes automatizados.
            </p>
            <div className="technologies">
              <span>Apache Kafka</span><span>Azure Cloud</span><span>PostgreSQL</span><span>MySQL</span><span>Java Spring Boot</span><span>Jenkins</span><span>Argo CD</span><span>Microsoft SQL Server</span>
            </div>
          </div>

          <div className="experience-item">
            <h3>Product Owner</h3>
            <h4>Pulse Software - Grupo Mateus </h4>
            <p className="details">
              <i className="far fa-calendar-alt"></i> Abr 2021 - Jan 2023 (1 ano 10 meses) <i className="fas fa-map-marker-alt"></i> São Luís, MA
            </p>
            <p className="description">
              Profissional experiente como Product Owner (PO), especializado em projetos financeiros, automação comercial e gestão de equipes. Liderança de 2 squads de desenvolvimento: uma squad voltada para automação comercial (PDV, Tesouraria e integrações), e uma squad de serviços financeiros (SF), com foco em integrações bancárias e financeiras, criação de meios e soluções financeiras para o negócio, automação de processos bancários, integrações com carteiras de pagamentos e PIX.
            </p>
            <div className="technologies">
              <span>Lean Inception</span><span>PBB</span><span>Scrum</span><span>Gestão de Produtos Digitais</span><span>Java</span><span>JavaScript</span><span>C++</span><span>PostgreSQL</span><span>MySQL</span><span>PIX</span><span>Carteiras Digitais</span><span>OKR</span><span>Roadmap</span>
            </div>
          </div>

          <div className="experience-item">
            <h3>Analista de Negócios / Analista de Sistemas</h3>
            <h4>Pulse Software - Grupo Mateus </h4>
            <p className="details">
              <i className="far fa-calendar-alt"></i> Out 2020 - Mar 2021 (6 meses) <i className="fas fa-map-marker-alt"></i> São Luís, MA
            </p>
            <p className="description">
              Colaborei com a aplicação do ágil em squads, realizando análises em bancos de dados utilizando PostgreSQL e MySQL Server. Além disso, realizei testes de API e aplicação em ambientes de desenvolvimento e acompanhei as implementações em produção.
            </p>
            <div className="technologies">
              <span>PostgreSQL</span><span>MySQL</span><span>SQL</span><span>BPMN</span><span>Airtable</span><span>Postman API</span><span>JIRA</span><span>Teste de Software</span><span>Levantamento de Requisitos</span><span>Mapeamento de Processos</span>
            </div>
          </div>

          <div className="experience-item">
            <h3>Estagiário de Desenvolvimento de Software</h3>
            <h4>Pulse Software - Grupo Mateus </h4>
            <p className="details">
              <i className="far fa-calendar-alt"></i> Jun 2019 - Set 2020 (1 ano 4 meses) <i className="fas fa-map-marker-alt"></i> São Luís, MA
            </p>
            <p className="description">
              Elaborar protótipos de projetos captando a oportunidade com o cliente e atribuindo em desenvolvimento (C++, JavaScript) de aplicações Desktop e Web. Experiência inicial com desenvolvimento de software e interação com clientes para entendimento de requisitos.
            </p>
            <div className="technologies">
              <span>C++</span><span>JavaScript</span><span>MongoDB</span><span>Node.js</span><span>GraphQL</span><span>React.js</span><span>Qt</span><span>Desenvolvimento Desktop</span><span>Desenvolvimento Web</span>
            </div>
          </div>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          <h2>Projetos Desenvolvidos</h2>
          <p className="subtitle">Soluções que desenvolvi ao longo da minha carreira</p>
          <div className="project-grid">
            <div className="project-item">
              <h3>Integração Financeira com PIX</h3>
              <p className="description">
                Sistema completo de integração com PIX para transações financeiras instantâneas, incluindo geração de QR codes e webhook de confirmação.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>PIX API</span><span>PostgreSQL</span>
              </div>
            </div>
            <div className="project-item">
              <h3>Gerenciamento de Preços</h3>
              <p className="description">
                Produto para controle e envio automatizado de preços, com sincronização em tempo real e histórico de alterações.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>Kafka</span><span>MongoDB</span>
              </div>
            </div>
            <div className="project-item">
              <h3>Sistema de Controle Financeiro</h3>
              <p className="description">
                Aplicação robusta para gestão financeira empresarial com relatórios avançados e dashboard executivo.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>PostgreSQL</span><span>Azure</span>
              </div>
            </div>
            <div className="project-item">
              <h3>Geração de Boletos</h3>
              <p className="description">
                Sistema automatizado para geração e gestão de boletos bancários com integração aos principais bancos.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>API Bancária</span><span>MySQL</span>
              </div>
            </div>
            <div className="project-item">
              <h3>Gestão de Comandas</h3>
              <p className="description">
                Sistema completo para gerenciamento de comandas de cafeterias e restaurantes com controle de pedidos e faturamento.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>MySQL</span><span>Docker</span>
              </div>
            </div>
            <div className="project-item">
              <h3>Integração iFood</h3>
              <p className="description">
                Integração completa com iFood para recebimento, processamento e faturamento automático de pedidos.
              </p>
              <div className="technologies">
                <span>Java</span><span>Spring Boot</span><span>iFood API</span><span>Kafka</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-info">
            <div className="logo">&lt;Josué Santos/&gt;</div>
            <p>Desenvolvedor Backend Java especializado em soluções escaláveis</p>
          </div>
          <div className="footer-social">
            <a href="https://linkedin.com" target="_blank" aria-label="LinkedIn" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com" target="_blank" aria-label="GitHub" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:josue@email.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
          <div className="copyright">
            <p>
              Feito com <i className="fas fa-heart"></i> e Next.js • 2025
            </p>
            <p>© 2025 Josué Santos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
