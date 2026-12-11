import { motion, type Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Container from '../components/Container';
import Footer from '../components/Footer';
import OfferJourney from '../components/OfferJourney';
import OfferCrossNav from '../components/OfferCrossNav';
import IndexLabel from '../components/IndexLabel';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const WHY_ME = [
  {
    icon: '⚡',
    title: 'Comprendre avant d’intégrer',
    desc: "Je regarde comment le travail circule, ce que vos équipes savent déjà faire et où une aide serait bienvenue.",
  },
  {
    icon: '🔄',
    title: 'Donner un rôle clair à l’IA',
    desc: "On définit ce qu’elle prépare, les informations dont elle a besoin, ses limites et ce qui reste à valider par une personne.",
  },
  {
    icon: '🔒',
    title: 'Construire pour que ça dure',
    desc: "Je mets en place avec vos équipes, dans votre environnement, puis je transmets pour que les usages puissent vivre sans dépendre de moi.",
  },
];

const PERFORMANCE = [
  { title: 'Après un rendez-vous', desc: 'L’IA prépare une synthèse et propose les prochaines actions. La personne concernée vérifie et décide de la suite.' },
  { title: 'Quand une question revient', desc: 'L’IA aide à retrouver une information dans les ressources choisies par l’équipe. La réponse reste à vérifier selon le contexte.' },
  { title: 'Avant une décision', desc: 'L’IA rassemble les éléments disponibles. Le dirigeant ou l’équipe garde le jugement et l’arbitrage.' },
];

const QVT = [
  { title: 'Moins de charge de préparation', desc: 'Moins de temps passé à rassembler ce qui existe déjà.' },
  { title: 'Plus de place pour le discernement', desc: 'Les personnes se concentrent sur leur connaissance du métier, leur jugement et leur relation aux autres.' },
  { title: 'Des usages qu’on s’approprie', desc: 'L’équipe participe aux choix, teste et fait évoluer les usages selon ses besoins.' },
];

const STEPS = [
  {
    num: '01',
    title: 'Comprendre le travail',
    desc: "On échange sur vos objectifs, vos pratiques et les personnes concernées. On repère les usages qui méritent d’être explorés.",
  },
  {
    num: '02',
    title: 'Choisir et mettre en place',
    desc: "On choisit un premier usage et on l’intègre à votre environnement, en clarifiant les accès, les données et les points de validation.",
  },
  {
    num: '03',
    title: 'Tester avec l’équipe',
    desc: "Les personnes concernées essaient sur des situations réelles. On regarde ce qui aide, ce qui manque et ce qui doit rester humain.",
  },
  {
    num: '04',
    title: 'Transmettre et faire évoluer',
    desc: "Je vous aide à prendre la main. On ajuste ensuite si les besoins ou les outils évoluent.",
  },
];

const METRICS = [
  { value: '5–7', label: 'leviers identifiés', sub: 'par diagnostic — priorisés par impact réel' },
  { value: '1–2h', label: 'récupérées par jour', sub: 'en moyenne après les quick wins' },
  { value: '4 jours', label: 'pour les premiers effets', sub: "plan d'action livré avec le rapport" },
];

const DIAGNOSTIC_INCLUDES = [
  'Entretien de 45 min enregistré — vos pratiques, vos besoins, vos mots',
  'Analyse IA de la transcription — 5–7 leviers à explorer et prioriser',
  "Rapport livré : matrice Impact/Effort + outils recommandés + plan quick wins 4 jours",
  'Échange de restitution de 30 min — on priorise et on choisit la suite',
];

const LADDER = [
  { num: '01', title: 'Diagnostic', desc: 'On repère et priorise les usages.' },
  { num: '02', title: 'Intégration', desc: 'On met en place avec l’équipe.' },
  { num: '03', title: 'Autonomie', desc: 'Vos équipes prennent la main.' },
];

export default function OfferIA() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{
            minHeight: '70vh',
            paddingTop: '140px',
            paddingBottom: '80px',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(118,107,255,0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(118,107,255,0.04) 1px, transparent 1px)
              `,
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 65% 55% at 50% 40%, rgba(118,107,255,0.13) 0%, transparent 70%)',
            }}
          />
          <Container className="relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" className="mb-6">
                <IndexLabel text="PROGRAMME — Intégration IA" />
              </motion.div>

              <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible" className="mb-5" style={{ color: 'var(--text)' }}>
                L'IA aux bons moments,{' '}
                <span style={{ color: 'var(--primary)' }}>aux bons endroits.</span>
                <br />
                Pas plus.
              </motion.h1>

              <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible" className="text-lg mb-4 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
                Je vous aide à intégrer l’IA là où elle facilite vraiment le travail : dans vos outils, avec vos équipes, au service de ce que vous voulez construire.
              </motion.p>

              <OfferCrossNav current="ia" />
            </div>
          </Container>
        </section>

        {/* L'opportunité */}
        <section style={{ paddingTop: 'var(--spacing-section-v)', paddingBottom: '48px' }}>
          <Container>
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <IndexLabel text="CONSTAT — L’opportunité de l’IA" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mb-4"
                style={{ color: 'var(--text)' }}
              >
                L’IA peut trouver sa place{' '}
                <span style={{ color: 'var(--primary)' }}>dans votre équipe.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mb-8"
                style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7 }}
              >
                Votre entreprise a ses façons de travailler, ses outils, ses savoir-faire. L’enjeu n’est pas
                d’ajouter de l’IA partout : c’est de comprendre où elle peut être utile, à qui et dans quelles conditions.
                Ensemble, on repère les bons moments pour lui confier une partie du travail. Vos équipes gardent
                la maîtrise ; l’IA les aide à préparer, retrouver, organiser ou transmettre ce qui compte.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5 }}
                className="card-base p-5"
                style={{ borderLeft: '3px solid var(--success)' }}
              >
                <p style={{ fontSize: '0.95rem', color: 'var(--muted)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--text)' }}>Mon approche :</strong> partir du travail réel, choisir un premier usage utile,
                  le mettre en place avec les personnes concernées — puis l’ajuster à l’usage.
                </p>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* Pourquoi moi */}
        <section style={{ paddingTop: '48px', paddingBottom: 'var(--spacing-section-v)' }}>
          <Container>
            <div className="max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <IndexLabel text="EXPERTISE — Une place utile dans votre équipe" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mb-8"
                style={{ color: 'var(--text)' }}
              >
                Je ne commence pas par un outil.{' '}
              <span style={{ color: 'var(--primary)' }}>Je commence par votre équipe.</span>
              </motion.h2>

              <div className="flex flex-col gap-4">
                {WHY_ME.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                  >
                    <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{item.title}</span>
                      <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '4px', lineHeight: 1.65 }}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Performance & QVT */}
        <section style={{ paddingTop: 'var(--spacing-section-v)', paddingBottom: 'var(--spacing-section-v)', background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <Container>
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <IndexLabel text="PROMESSE — Le travail et l’équipe" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mb-4"
                style={{ color: 'var(--text)' }}
              >
                Du temps retrouvé.{' '}
                <span style={{ color: 'var(--primary)' }}>Un travail qui circule mieux.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mb-10"
                style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7 }}
              >
                L’IA ne décide pas à la place de votre équipe. Elle peut l’aider à mieux voir, préparer et avancer.
              </motion.p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Performance */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2" style={{ color: 'var(--primary)', fontSize: '1.05rem' }}>
                    🚀 En pratique — exemples illustratifs
                  </h3>
                  <div className="flex flex-col gap-3">
                    {PERFORMANCE.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ delay: i * 0.06, duration: 0.4 }}
                        className="p-4 rounded-xl"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
                      >
                        <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{item.title}</span>
                        <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: '4px', lineHeight: 1.65 }}>{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* QVT */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2" style={{ color: 'var(--success)', fontSize: '1.05rem' }}>
                    🌱 Pour l’équipe
                  </h3>
                  <div className="flex flex-col gap-3">
                    {QVT.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ delay: i * 0.06, duration: 0.4 }}
                        className="p-4 rounded-xl"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
                      >
                        <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.9rem' }}>{item.title}</span>
                        <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: '4px', lineHeight: 1.65 }}>{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Comment on travaille */}
        <section style={{ paddingTop: 'var(--spacing-section-v)', paddingBottom: 'var(--spacing-section-v)' }}>
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-4">
                <IndexLabel text="MÉTHODE — À la bonne place" />
              </div>
              <h2 className="mb-4" style={{ color: 'var(--text)' }}>
                On commence là{' '}
                <span style={{ color: 'var(--primary)' }}>où ça fait sens.</span>
              </h2>
              <p className="mb-8" style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                Un usage ponctuel, une aide dans un flux existant ou, si c’est pertinent, un agent IA avec un rôle défini : on choisit la solution adaptée à votre équipe.
              </p>

              <div className="flex flex-col gap-4">
                {STEPS.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    className="card-base p-5"
                    style={{ borderTop: '2px solid var(--primary)' }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)' }}>{step.num}</span>
                      <h3 style={{ color: 'var(--text)', fontSize: '0.95rem', fontWeight: 600 }}>{step.title}</h3>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.65 }}>{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Métriques */}
        <section style={{ paddingTop: '64px', paddingBottom: '64px' }}>
          <Container>
            <div className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {METRICS.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    className="card-base p-5 text-center"
                  >
                    <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{m.value}</div>
                    <div style={{ color: 'var(--text)', fontWeight: 600, fontSize: '0.82rem', marginTop: '6px' }}>{m.label}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: '3px' }}>{m.sub}</div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: 0.3, duration: 0.45 }}
                className="mt-5 p-5 rounded-2xl text-center"
                style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', fontStyle: 'italic', lineHeight: 1.65 }}>
                  "En 45 minutes, on a identifié 6 tâches à automatiser. Mon équipe récupère 90 minutes par jour depuis."
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginTop: '8px' }}>
                  — Directeur d'une PME, 12 collaborateurs
                </p>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section style={{ paddingTop: 'var(--spacing-section-v)', paddingBottom: 'var(--spacing-section-v)', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="mb-5">
                <IndexLabel text="OFFRE — Diagnostic Flux & IA" />
              </div>
              <h2 className="mb-5" style={{ color: 'var(--text)' }}>
                On en discute ?{' '}
                <span style={{ color: 'var(--primary)' }}>45 minutes.</span>
              </h2>
              <p className="mb-12" style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7 }}>
                Vous me racontez votre contexte et ce que vous aimeriez rendre possible. Je vous partage un premier regard
                sur la place que l’IA pourrait prendre dans votre travail. On voit ensuite si un diagnostic est utile.
              </p>

              {/* Deliverables card */}
              <div className="mb-12 text-left rounded-2xl p-7" style={{ background: 'var(--surface2)', border: '1px solid var(--border-strong)' }}>
                <p className="mb-5" style={{ color: 'var(--text)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.07em', textTransform: 'uppercase' }}>Si l’on poursuit : Diagnostic Flux & IA</p>
                <ul className="flex flex-col gap-4">
                  {DIAGNOSTIC_INCLUDES.map((item, i) => (
                    <li key={i} className="flex items-start gap-3" style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                      <span style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap' }}>990 €</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--muted)', marginLeft: '8px' }}>— pour le diagnostic, imputable sur l’intégration si on continue ensemble.</span>
                </div>
              </div>

              {/* LADDER */}
              <div className="mb-12">
                <p className="mb-6" style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.5 }}>Et si on va plus loin ensemble</p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-3">
                  {LADDER.map((l, i) => (
                    <div key={l.num} className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
                      <div
                        className="w-full md:w-auto rounded-xl text-center"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)', padding: '16px 28px' }}
                      >
                        <div style={{ fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700, letterSpacing: '0.07em' }}>{l.num}</div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginTop: '5px' }}>{l.title}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '3px' }}>{l.desc}</div>
                      </div>
                      {i < LADDER.length - 1 && (
                        <>
                          <span className="hidden md:block" style={{ color: 'var(--muted)', opacity: 0.3, fontSize: '1rem' }}>→</span>
                          <span className="block md:hidden" style={{ color: 'var(--muted)', opacity: 0.3, fontSize: '1rem' }}>↓</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 justify-center mb-8">
                <a
                  href="https://cal.com/fabrice-liut/45-min-meeting?overlayCalendar=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: '1rem', padding: '16px 32px' }}
                >
                  Prendre 45 min
                </a>
                <Link to="/" className="btn-secondary" style={{ fontSize: '1rem', padding: '15px 28px' }}>
                  ← Retour à l'accueil
                </Link>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', opacity: 0.7 }}>
                Pas sûr ? Pas grave. On échange, on voit si ça colle. Si ce n'est pas le bon moment, on se le dit.
              </p>
            </motion.div>
          </Container>
        </section>
        <OfferJourney current="ia" />
      </main>
      <Footer />
    </>
  );
}
