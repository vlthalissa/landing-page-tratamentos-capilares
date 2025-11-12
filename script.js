/* ===================================
   TELMA SOUZA - LANDING PAGE JS
   =================================== */

// ========================================
// FUNÇÕES GLOBAIS (disponíveis imediatamente)
// ========================================

// Função para abrir WhatsApp
window.abrirWhatsApp = function () {
  console.log("🔗 Abrindo WhatsApp...");
  const numero = "5511999999999"; // Substituir pelo número real
  const mensagem = encodeURIComponent(
    "Olá! Gostaria de agendar uma avaliação gratuita para tratamento capilar. 💁‍♀️✨"
  );
  const url = `https://wa.me/${numero}?text=${mensagem}`;
  console.log("📱 URL WhatsApp:", url);
  window.open(url, "_blank");
};

// Função para abrir redes sociais
window.abrirRedeSocial = function (rede) {
  const urls = {
    instagram: "https://instagram.com/telmasouzatratamentos",
    whatsapp: "https://wa.me/5511999999999",
    tiktok: "https://tiktok.com/@telmasouzatratamentos",
  };

  if (urls[rede]) {
    window.open(urls[rede], "_blank");
  }
};

// ========================================
// INICIALIZAÇÃO DO DOM
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // CONFIGURAÇÕES E VARIÁVEIS
  // ========================================

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const header = document.querySelector("header");
  let lastScrollY = window.scrollY;

  // ========================================
  // MENU MOBILE
  // ========================================

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // ========================================
  // SMOOTH SCROLL PARA LINKS INTERNOS
  // ========================================

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Fechar menu mobile após clique
        if (mobileMenu) {
          mobileMenu.classList.add("hidden");
        }
      }
    });
  });

  // ========================================
  // ANIMAÇÕES DE SCROLL
  // ========================================

  // Observer para animações de entrada
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Aplicar animação aos elementos
  document
    .querySelectorAll(".glass-card, .before-after, .fade-in")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "all 0.6s ease";
      observer.observe(el);
    });

  // ========================================
  // HEADER SCROLL EFFECT E MENU ATIVO
  // ========================================

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Ocultar/mostrar header
    if (header) {
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
    }

    lastScrollY = currentScrollY;

    // Destacar item do menu conforme seção visível
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (currentScrollY >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("text-primary-500");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("text-primary-500");
      }
    });
  });

  // ========================================
  // GALERIA ANTES/DEPOIS
  // ========================================

  document.querySelectorAll(".before-after").forEach((item, index) => {
    item.addEventListener("click", () => {
      // Modal simples - pode ser substituído por um modal mais elaborado
      const transformacoes = [
        "Hidratação Profunda - Resultado impressionante em fios ressecados",
        "Hidratação Nutritiva - Cabelos sedosos e brilhantes",
        "Reconstrução Capilar - Fios fortalecidos e saudáveis",
        "Redução de Volume - Cabelos disciplinados e manejáveis",
        "Coloração + Corte - Transformação completa do visual",
        "Tratamento Completo - Resultado que transforma a autoestima",
      ];

      alert(
        `✨ ${
          transformacoes[index] || "Transformação Capilar"
        }\n\n💡 Esta é uma prévia. Em uma implementação real, aqui seria aberto um modal com as fotos antes/depois em alta resolução.`
      );
    });
  });

  // ========================================
  // ANIMAÇÕES AVANÇADAS (OPCIONAL)
  // ========================================

  // Parallax sutil no hero
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector("#inicio");
    if (hero) {
      const rate = scrolled * -0.5;
      hero.style.transform = `translateY(${rate}px)`;
    }
  });

  // ========================================
  // UTILITÁRIOS
  // ========================================

  // Função para debug (remover em produção)
  window.debugLandingPage = function () {
    console.log("🌸 Telma Souza Landing Page");
    console.log("✅ JavaScript carregado com sucesso");
    console.log("📱 Menu mobile:", mobileMenu ? "OK" : "Não encontrado");
    console.log(
      "🔗 Links internos:",
      document.querySelectorAll('a[href^="#"]').length
    );
    console.log("📋 Seções:", document.querySelectorAll("section[id]").length);
  };

  // Log de inicialização
  console.log("🌸 Telma Souza Landing Page - JavaScript inicializado");
});

// Função para analytics (integração futura)
window.trackEvent = function (event, properties = {}) {
  // Integração com Google Analytics, Meta Pixel, etc.
  console.log(`📊 Event: ${event}`, properties);
};
