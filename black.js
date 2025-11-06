// ===== blackfriday-codeminds.js =====

// Desabilitar scroll durante o vídeo introdutório
document.body.style.overflow = 'hidden';

// Configurar vídeo introdutório
const video = document.getElementById('introVideo');
video.controls = false;
video.addEventListener('ended', () => {
  document.body.style.overflow = 'auto';
});

// Configurar countdown para Black Friday
const end = new Date('2025-12-01T02:59:59Z').getTime();

function tick() {
  const now = Date.now();
  let t = Math.max(0, end - now);
  
  const d = Math.floor(t / 86400000);
  t -= d * 86400000;
  
  const h = Math.floor(t / 3600000);
  t -= h * 3600000;
  
  const m = Math.floor(t / 60000);
  t -= m * 60000;
  
  const s = Math.floor(t / 1000);
  
  document.getElementById('d').textContent = String(d).padStart(2, '0');
  document.getElementById('h').textContent = String(h).padStart(2, '0');
  document.getElementById('m').textContent = String(m).padStart(2, '0');
  document.getElementById('s').textContent = String(s).padStart(2, '0');
  
  requestAnimationFrame(tick);
}

tick();

// Sistema de vagas limitadas
let vagasTotais = 100;
let vagasPreenchidas = 80;

const fill = document.getElementById('progress-fill');
const text = document.getElementById('progress-text');

function atualizarVagas() {
  const perc = (vagasPreenchidas / vagasTotais) * 100;
  fill.style.width = perc + '%';
  text.textContent = `${vagasPreenchidas} de ${vagasTotais} vagas preenchidas`;
}

atualizarVagas();

// ===== Integração com Google Tag Manager (GTM) =====

// Função para disparar eventos no GTM
function disparaEventoGTM(nomeEvento, dados = {}) {
  if (typeof window.dataLayer !== 'undefined') {
    window.dataLayer.push({
      event: nomeEvento,
      ...dados
    });
    console.log(`Evento GTM disparado: ${nomeEvento}`, dados);
  } else {
    console.warn('dataLayer não está disponível. GTM pode não estar configurado corretamente.');
  }
}

// Disparar evento de visualização da página Black Friday
disparaEventoGTM('view_black_friday_page', {
  page_title: 'Black Friday CodeMinds',
  page_url: window.location.href,
  timestamp: new Date().toISOString()
});

// Adicionar listeners aos botões de ação
document.addEventListener('DOMContentLoaded', function() {
  // Botão "Garantir minha vaga"
  const btnGarantirVaga = document.querySelector('[data-gtm-event="click_guarantee_spot"]');
  if (btnGarantirVaga) {
    btnGarantirVaga.addEventListener('click', function(e) {
      disparaEventoGTM('click_guarantee_spot', {
        button_text: 'Garantir minha vaga',
        section: 'hero',
        timestamp: new Date().toISOString()
      });
    });
  }

  // Botão "Matricular agora" do Plano Anual
  const btnMatricularAnual = document.querySelector('[data-gtm-event="click_enroll_annual"]');
  if (btnMatricularAnual) {
    btnMatricularAnual.addEventListener('click', function(e) {
      disparaEventoGTM('click_enroll_annual', {
        plan: 'Anual',
        price: 'R$179,90/mês',
        button_text: 'Matricular agora',
        section: 'pricing',
        timestamp: new Date().toISOString()
      });
    });
  }

  // Botão "Matricular agora" do Plano Semestral
  const btnMatricularSemestral = document.querySelector('[data-gtm-event="click_enroll_semiannual"]');
  if (btnMatricularSemestral) {
    btnMatricularSemestral.addEventListener('click', function(e) {
      disparaEventoGTM('click_enroll_semiannual', {
        plan: 'Semestral',
        price: 'R$199,90/mês',
        button_text: 'Matricular agora',
        section: 'pricing',
        timestamp: new Date().toISOString()
      });
    });
  }

  // Botão "Começar" do Plano Mensal
  const btnMatricularMensal = document.querySelector('[data-gtm-event="click_enroll_monthly"]');
  if (btnMatricularMensal) {
    btnMatricularMensal.addEventListener('click', function(e) {
      disparaEventoGTM('click_enroll_monthly', {
        plan: 'Mensal',
        price: 'R$219,90',
        button_text: 'Começar',
        section: 'pricing',
        timestamp: new Date().toISOString()
      });
    });
  }
});

// Rastrear scroll para engajamento
let scrollTracked = false;
window.addEventListener('scroll', function() {
  if (!scrollTracked && window.scrollY > 300) {
    disparaEventoGTM('scroll_engagement', {
      scroll_depth: 'medium',
      timestamp: new Date().toISOString()
    });
    scrollTracked = true;
  }
});

console.log('Black Friday CodeMinds - Script carregado com sucesso!');
