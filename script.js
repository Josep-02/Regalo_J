// ---------- CONFIG ----------
// Edit these messages freely — they're picked at random each time.
const messages = [
  "Qué gusto volver a coincidir contigo.",
  "Disfruto mucho de nuestras pláticas.",
  "El tiempo no cambió tu buena vibra.",
  "Una bonita amistad que se reencuentra.",
  "Gracias por la confianza de siempre.",
  "Qué lindo es compartir ideas contigo.",
  "Valorando cada conversación sincera.",
  "Un paso a la vez, disfrutando el camino.",
  "Contento de saber de ti nuevamente.",
  "La tranquilidad de hablar con franqueza.",
  "Que Dios guíe siempre tus pasos.",
  "En las manos de Dios todo fluye mejor.",
  "Buscando siempre la paz y la sabiduría.",
  "Que la voluntad de Dios sea la que guíe.",
  "Dios en el centro de nuestras decisiones.",
  "Creciendo en fe y en madurez.",
  "Todo a su tiempo y sin prisas.",
  "Que Dios bendiga tus proyectos y tu vida.",
  "La tranquilidad de hacer las cosas bien.",
  "Aprendiendo y caminando con paciencia.",
  "Aquí tienes a alguien en quien confiar.",
  "Tu tranquilidad siempre es importante.",
  "Cero presiones, solo buena vibra.",
  "Respetando siempre tu espacio y tus tiempos.",
  "Construyendo una base sólida de confianza.",
  "Apoyándote a la distancia en tus metas.",
  "Sin expectativas raras, solo sinceridad.",
  "Siempre deseándote lo mejor de corazón.",
  "Tu paz no se negocia con nada.",
  "Un espacio seguro para conversar tranquilos.",
  "Un pequeño proyecto de código para ti.",
  "Me sirvió de práctica y me acordé de ti.",
  "Combinando diseño, fe y buenas frases.",
  "Un detalle creativo para sacarte una sonrisa.",
  "Programando ideas para compartir buena vibra.",
  "De un estudiante de ingeniería para ti.",
  "Un rincón digital hecho con respeto y cariño.",
  "Las flores digitales no se marchitan.",
  "Un gusto compartirte lo que voy creando.",
  "Espero que este diseño te dé un momento de paz.",
  "Que tengas una excelente semana.",
  "Mucho éxito en todo lo que hagas hoy.",
  "Que nunca te falte motivo para sonreír.",
  "Mente positiva y fe en lo que viene.",
  "Con la cabeza en alto y la conciencia tranquila.",
  "\"El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.\" — 1 Corintios 13:4",
  "\"Todo lo hizo hermoso en su tiempo; y ha puesto eternidad en el corazón de ellos, sin que alcance el hombre a entender la obra que ha hecho Dios desde el principio hasta el fin.\" — Eclesiastés 3:11",
  "\"Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.\" — Proverbios 16:3",
  "\"Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado, por lo que se gozó mi corazón, y con mi cántico le alabaré.\" — Salmos 28:7",
  "\"Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto.\" — Colosenses 3:14",
  "\"Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.\" — Proverbios 3:5",
  "\"Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón.\" — Salmos 37:4",
  "\"Y nosotros hemos conocido y creído el amor que Dios tiene para con nosotros. Dios es amor; y el que permanece en amor, permanece en Dios, y Dios en él.\" — 1 Juan 4:16",
  "\"Todas vuestras cosas sean hechas con amor.\" — 1 Corintios 16:14",
  "\"Jehová guardará tu salida y tu entrada desde ahora y para siempre.\" — Salmos 121:8"
];

// Shown once, permanently, at the end of the presentation.
const closingMessage = "Y esperaré en su tiempo perfecto, contigo";

// Anchor points (as % of viewport) spread around the edges/top of the
// screen, away from the flower which sits bottom-and-center. Spaced out
// generously so five bubbles can be visible at once without overlapping.
const anchors = [
  { top: '5%',  left: '5%' },
  { top: '5%',  right: '5%' },
  { top: '21%', left: '4%' },
  { top: '21%', right: '4%' },
  { top: '37%', left: '6%' },
  { top: '37%', right: '6%' },
  { top: '53%', left: '4%' },
  { top: '53%', right: '4%' },
  { top: '69%', left: '7%' },
  { top: '69%', right: '7%' },
  { top: '84%', left: '9%' },
  { top: '84%', right: '9%' }
];

const NUM_VISIBLE_MESSAGES = 5;   // how many phrases show on screen at once
const MESSAGES_HOLD_TIME = 28000; // ms the 5 phrases stay visible together
const GAP_TIME = 1000;            // ms pause before the phrases fade in
const FADE_TIME = 1000;           // ms fade-out duration (matches CSS transition)
// GAP_TIME + MESSAGES_HOLD_TIME + FADE_TIME = 30000ms -> a new batch of 5
// phrases appears roughly every 30 seconds.
const LONG_MESSAGE_LENGTH = 90;   // chars — verses get a smaller, narrower bubble
const FINALE_LEAD_TIME = 4200;    // ms the pre-finale sky/moon/comet play before the closing line

// ---------- STARS ----------
function makeStars(count = 90) {
  const sky = document.getElementById('sky');
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.top = Math.random() * 70 + '%';
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
    s.style.animationDuration = (2 + Math.random() * 2).toFixed(2) + 's';
    frag.appendChild(s);
  }
  sky.appendChild(frag);
}

// ---------- GRASS ----------
function makeGrass(count = 46) {
  const field = document.getElementById('grassField');
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const blade = document.createElement('div');
    blade.className = 'blade';
    const height = 26 + Math.random() * 46;
    const delay = (Math.random() * 0.8).toFixed(2);
    const swayDur = (3 + Math.random() * 2.5).toFixed(2);
    const swayA = (-6 - Math.random() * 6).toFixed(1);
    const swayB = (6 + Math.random() * 6).toFixed(1);

    blade.style.height = height + 'px';
    blade.style.marginLeft = (Math.random() * 3).toFixed(1) + 'px';
    blade.style.marginRight = (Math.random() * 3).toFixed(1) + 'px';
    blade.style.setProperty('--grow-delay', delay + 's');
    blade.style.setProperty('--sway-dur', swayDur + 's');
    blade.style.setProperty('--sway-a', swayA + 'deg');
    blade.style.setProperty('--sway-b', swayB + 'deg');

    frag.appendChild(blade);
  }
  field.appendChild(frag);
}

// ---------- HELPERS ----------
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- FLOATING MESSAGES ----------
// A shuffled queue of all 50 phrases (45 messages + 5 verses). Each cycle
// pulls the next 5 out of the queue — so nothing repeats until the whole
// set has been shown — displays them at random anchor points for
// MESSAGES_HOLD_TIME, fades them out, and pulls the next batch. Once the
// queue is empty (all 50 shown, ~10 batches x ~30s) it hands off to the
// pre-finale sequence instead of pulling another batch.
let messageQueue = shuffle(messages);

function cycleMessages() {
  const layer = document.getElementById('messageLayer');
  if (!layer) return;

  if (messageQueue.length === 0) {
    startFinaleSequence();
    return;
  }

  const chosenMessages = messageQueue.splice(0, NUM_VISIBLE_MESSAGES);
  const chosenAnchors = shuffle(anchors).slice(0, chosenMessages.length);
  const bubbles = [];

  chosenAnchors.forEach((anchor, i) => {
    const text = chosenMessages[i];
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    if (text.length > LONG_MESSAGE_LENGTH) {
      bubble.classList.add('message-bubble--long');
    }
    bubble.style.top = anchor.top;
    bubble.style.left = anchor.left || 'auto';
    bubble.style.right = anchor.right || 'auto';

    const span = document.createElement('span');
    span.textContent = text;
    bubble.appendChild(span);

    layer.appendChild(bubble);
    bubbles.push(bubble);
  });

  // fade the batch in together
  setTimeout(() => {
    requestAnimationFrame(() => bubbles.forEach(b => b.classList.add('show')));
  }, GAP_TIME);

  // after the hold time, fade them out, clean up, and pull the next batch
  // (or trigger the finale once the queue is empty)
  setTimeout(() => {
    bubbles.forEach(b => b.classList.remove('show'));
    setTimeout(() => {
      bubbles.forEach(b => b.remove());
      cycleMessages();
    }, FADE_TIME);
  }, GAP_TIME + MESSAGES_HOLD_TIME);
}

// ---------- PRE-FINALE SEQUENCE ----------
// Runs once, right after the last batch of phrases fades out and before
// the closing line appears: the stars glow brighter, the moon grows and
// slides to the right edge (only a quarter of it staying on screen), and
// a small comet streaks across the background in a curved fall from the
// top-left toward the bottom-right.
function startFinaleSequence() {
  document.body.classList.add('pre-finale');

  const moon = document.querySelector('.moon');
  if (moon) moon.classList.add('finale-move');

  spawnComet();

  setTimeout(showClosing, FINALE_LEAD_TIME);
}

function spawnComet() {
  const layer = document.getElementById('cometLayer');
  if (!layer) return;
  const comet = document.createElement('div');
  comet.className = 'comet';
  layer.appendChild(comet);
  comet.addEventListener('animationend', () => comet.remove(), { once: true });
}

function showClosing() {
  const closing = document.getElementById('closingMessage');
  const textEl = document.getElementById('closingText');
  textEl.textContent = closingMessage;
  closing.classList.add('show');
}

// ---------- BACKGROUND MUSIC ----------
// Looks for an <audio id="bgMusic"> element (see index.html) and tries to
// start it. Most browsers block audio with sound until the visitor
// interacts with the page at least once, so we retry on the first tap/click.
function initBackgroundMusic() {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;

  audio.volume = 0.30;

  const tryPlay = () => audio.play().catch(() => {});
  tryPlay();

  const resume = () => {
    tryPlay();
    document.removeEventListener('click', resume);
    document.removeEventListener('touchstart', resume);
  };
  document.addEventListener('click', resume, { once: true });
  document.addEventListener('touchstart', resume, { once: true });
}

// ---------- INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  makeStars();
  makeGrass();
  initBackgroundMusic();

  // let the flower's growth sequence get going, then unpause it and
  // start the message cycle
  document.body.classList.remove('flowers-loading');
  setTimeout(cycleMessages, 3600);
});
