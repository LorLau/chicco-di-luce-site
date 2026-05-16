import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { Leaf, ShoppingBasket, Recycle, Mail, Phone, MapPin, Clock, Instagram, Facebook, MessageSquare, Sparkles, HeartHandshake } from 'lucide-react';
import './styles.css';

const whatsappUrl = 'https://wa.me/393355887097';

function Button({ children, href, variant = 'primary', external = false }) {
  return (
    <a className={`btn ${variant === 'outline' ? 'btn-outline' : 'btn-primary'}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children}
    </a>
  );
}

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="section-title">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <article className="card feature-card">
      <div className="icon-box">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ProductCard({ image, name, desc }) {
  return (
    <article className="card product-card">
      <img src={image} alt={name} />
      <div className="product-content">
        <h3>{name}</h3>
        <p>{desc}</p>
        <Button href={whatsappUrl} external variant="outline"><ShoppingBasket size={18}/> Chiedi disponibilità</Button>
      </div>
    </article>
  );
}

const products = [
  { image: '/images/alimentazione-biologica.jpg', name: 'Alimentazione Biologica', desc: 'Pasta, cereali, farine, conserve, snack naturali e prodotti biologici per la spesa quotidiana.' },
  { image: '/images/frutta-verdura-bio.jpg', name: 'Frutta e Verdura di Stagione', desc: 'Prodotti freschi, stagionali e selezionati con attenzione alla qualità e alla provenienza.' },
  { image: '/images/tisane-infusi-benessere.jpg', name: 'Tisane, Infusi e Benessere Naturale', desc: 'Erbe officinali, tisane rilassanti, tè biologici e prodotti dedicati all’equilibrio quotidiano.' },
  { image: '/images/cosmesi-naturale.jpg', name: 'Cosmesi Naturale e Cura della Persona', desc: 'Saponi naturali, creme bio, shampoo delicati, oli essenziali e prodotti per il benessere personale.' },
  { image: '/images/casa-ecologica-sfusi.jpg', name: 'Casa Ecologica e Prodotti Sfusi', desc: 'Detersivi ecologici, prodotti riutilizzabili e soluzioni sostenibili per la casa.' },
  { image: '/images/idee-regalo-naturali.jpg', name: 'Idee Regalo Naturali e Prodotti Speciali', desc: 'Cesti regalo, articoli stagionali e prodotti scelti con cura per occasioni speciali.' },
];

const galleryImages = [
  { src: '/images/frutta-verdura-bio.jpg', alt: 'Cassette di frutta e verdura biologica' },
  { src: '/images/negozio-benessere-naturale.jpg', alt: 'Angolo benessere naturale Chicco di Luce' },
  { src: '/images/pietre-cristalli.jpg', alt: 'Pietre e cristalli naturali' },
  { src: '/images/pane-bio.jpg', alt: 'Pane biologico artigianale' },
  { src: '/images/cereali-legumi-bio.jpg', alt: 'Cereali, legumi e farine biologiche' },
  { src: '/images/prodotti-naturali-casa.jpg', alt: 'Prodotti naturali per la casa' },
];

function App() {
  return (
    <div>
      <header className="site-header">
        <a href="#home" className="brand"><img src="/images/logo-chicco-di-luce.jpg" alt="Logo Chicco di Luce" /> <span>Chicco di Luce</span></a>
        <nav>
          <a href="#about">Chi siamo</a>
          <a href="#prodotti">Prodotti</a>
          <a href="#benessere">Benessere</a>
          <a href="#gallery">Gallery</a>
          <a href="#contatti">Contatti</a>
        </nav>
        <Button href={whatsappUrl} external><MessageSquare size={18}/> WhatsApp</Button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="kicker">Negozio biologico a Cadrezzate con Osmate</p>
              <h1>Ciò che nutre, resta.</h1>
              <p className="hero-text">Chicco di Luce è un luogo dedicato all’alimentazione consapevole, al benessere naturale e alla ricerca di uno stile di vita più equilibrato. Un negozio biologico autentico dove qualità, ascolto e umanità si incontrano ogni giorno.</p>
              <div className="hero-actions">
                <Button href="#prodotti"><ShoppingBasket size={18}/> Scopri i prodotti</Button>
                <Button href={whatsappUrl} external variant="outline"><MessageSquare size={18}/> WhatsApp diretto</Button>
              </div>
            </motion.div>
            <motion.div className="hero-image" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
              <img src="/images/hero-frutta-verdura.jpg" alt="Prodotti biologici Chicco di Luce" />
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container">
            <SectionTitle kicker="chi siamo" title="Chicco di Luce" subtitle="Natura, alimentazione consapevole e benessere quotidiano: un luogo autentico dove corpo e mente possano ritrovare equilibrio attraverso il cibo, l’ascolto e uno stile di vita più naturale." />
            <div className="about-text">
              <p>Chicco di Luce, in Via San Francesco 96 a Cadrezzate con Osmate, vuole essere un punto di riferimento per tutte le persone che desiderano prendersi cura di sé attraverso un’alimentazione sana, prodotti naturali e una maggiore consapevolezza del proprio benessere.</p>
              <p>Laura e Lorenzo selezionano con attenzione prodotti biologici certificati, italiani e il più possibile a chilometro zero, privilegiando qualità, gusto ed equilibrio. Il negozio propone alimenti dedicati a chi segue uno stile alimentare naturale, vegetariano, vegano o necessita di prodotti specifici per intolleranze e allergie.</p>
              <p>Chicco di Luce è anche uno spazio dedicato al benessere olistico: su appuntamento è possibile effettuare trattamenti di riflessologia plantare, percorsi olistici, test kinesiologici per fiori di Bach e sedute Reiki.</p>
              <p>Nel tempo il negozio è diventato anche un luogo di incontro e crescita, attraverso corsi, eventi e momenti formativi dedicati all’alimentazione naturale e al benessere della persona.</p>
              <p className="quote">Entrare da Chicco di Luce significa iniziare un percorso fatto di curiosità, nuovi sapori, ricerca del benessere e miglioramento del proprio stile di vita.</p>
            </div>
            <div className="features-grid">
              <FeatureCard icon={<Leaf size={22}/>} title="Selezione Bio" text="Prodotti biologici selezionati, marchi di fiducia e proposte naturali per la spesa quotidiana." />
              <FeatureCard icon={<HeartHandshake size={22}/>} title="Ascolto e Consiglio" text="Laura e Lorenzo accompagnano i clienti nella scelta dei prodotti più adatti alle loro esigenze." />
              <FeatureCard icon={<Sparkles size={22}/>} title="Benessere Naturale" text="Trattamenti olistici, Reiki, riflessologia plantare e percorsi dedicati all’equilibrio della persona." />
            </div>
          </div>
        </section>

        <section id="prodotti" className="section muted">
          <div className="container">
            <SectionTitle kicker="il negozio" title="Le nostre categorie" subtitle="Scopri alcune delle principali categorie presenti nel negozio Chicco di Luce: natura, benessere e qualità per la vita quotidiana." />
            <div className="products-grid">{products.map((p) => <ProductCard key={p.name} {...p} />)}</div>
          </div>
        </section>

        <section id="benessere" className="section">
          <div className="container two-col">
            <div>
              <p className="kicker">studio olistico</p>
              <h2>Uno spazio per il benessere della persona</h2>
              <p>Su appuntamento, Chicco di Luce propone trattamenti e percorsi dedicati all’equilibrio naturale: riflessologia plantare, trattamenti olistici, test kinesiologici per fiori di Bach e sedute Reiki.</p>
              <p>Durante l’anno vengono organizzati anche corsi e momenti formativi su alimentazione, benessere e crescita personale, in collaborazione con professionisti del settore.</p>
              <Button href={whatsappUrl} external><MessageSquare size={18}/> Prenota o chiedi informazioni</Button>
            </div>
            <img className="rounded-img" src="/images/negozio-benessere-naturale.jpg" alt="Benessere naturale Chicco di Luce" />
          </div>
        </section>

        <section id="gallery" className="section muted">
          <div className="container">
            <SectionTitle kicker="atmosfera del negozio" title="Dentro Chicco di Luce" subtitle="Prodotti biologici, benessere naturale, idee regalo e piccoli dettagli che raccontano l’anima del negozio." />
            <div className="gallery-grid">{galleryImages.map((img) => <img key={img.src} src={img.src} alt={img.alt} />)}</div>
          </div>
        </section>

        <section id="contatti" className="section">
          <div className="container">
            <SectionTitle kicker="contatti" title="Ti aspettiamo in negozio" subtitle="Prenotazioni, disponibilità prodotti, informazioni e richieste: contattaci via WhatsApp, telefono o email." />
            <div className="contact-grid">
              <div className="contact-cards">
                <div className="mini-card"><MapPin size={20}/><strong>Indirizzo</strong><span>Via San Francesco 96, 21062 Cadrezzate con Osmate (VA)</span></div>
                <div className="mini-card"><Phone size={20}/><strong>Telefono / WhatsApp</strong><span>335 5887097</span></div>
                <div className="mini-card"><Mail size={20}/><strong>Email</strong><span>chiccodiluce@gmail.com</span></div>
                <div className="mini-card"><Clock size={20}/><strong>Orari</strong><span>Mar–Sab 9:30–13:00 / 15:30–19:30<br/>Domenica e lunedì chiuso</span></div>
                <div className="social-row">
                  <Button href="https://www.facebook.com/ChiccoDiLuceDiVarsalonaLaura/" external variant="outline"><Facebook size={18}/> Facebook</Button>
                  <Button href="https://www.instagram.com/chiccodiluce/" external variant="outline"><Instagram size={18}/> Instagram</Button>
                </div>
              </div>
              <iframe title="Mappa Chicco di Luce" src="https://www.google.com/maps?q=Via+San+Francesco+96+Cadrezzate+con+Osmate&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </section>
      </main>

      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Contatta Chicco di Luce su WhatsApp"><MessageSquare size={26}/></a>

      <footer>
        <div className="container footer-grid">
          <div><strong>Chicco di Luce</strong><p>Negozio biologico e benessere naturale a Cadrezzate con Osmate.</p></div>
          <div><strong>Link utili</strong><a href="#about">Chi siamo</a><a href="#prodotti">Prodotti</a><a href="#contatti">Contatti</a></div>
          <div><strong>Contatti</strong><p>Via San Francesco 96<br/>21062 Cadrezzate con Osmate (VA)<br/>chiccodiluce@gmail.com</p></div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Chicco di Luce. Tutti i diritti riservati.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
