import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, MapPin, Phone, Instagram, Star, Heart, Gem, Camera, CalendarDays, ChevronDown, Check, Play, Send } from 'lucide-react'
import ThreeBackdrop from './components/ThreeBackdrop'

const phone = '+14164510478'
const instagram = 'https://www.instagram.com/unzela_artistry'
const address = '4222 Dixie Rd, Mississauga, ON L4W 1M6, Canada'
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=4222+Dixie+Rd%2C+Mississauga%2C+ON+L4W+1M6%2C+Canada'

const photos = [
  { title: 'The Bridal Portrait', category: 'Bridal', src: '/images/unzela-01.jpg' },
  { title: 'The Wedding Look', category: 'Bridal', src: '/images/unzela-02.jpg' },
  { title: 'Soft Garden Glam', category: 'Occasion', src: '/images/unzela-03.jpg' },
  { title: 'Traditional Bridal Detail', category: 'Bridal', src: '/images/unzela-04.jpg' },
  { title: 'Evening Elegance', category: 'Occasion', src: '/images/unzela-05.jpg' },
  { title: 'Classic Occasion Makeup', category: 'Occasion', src: '/images/unzela-06.jpg' },
  { title: 'Celebration Glam', category: 'Bridal', src: '/images/unzela-07.jpg' },
  { title: 'Veiled Bride', category: 'Bridal', src: '/images/unzela-08.jpg' },
  { title: 'Portrait Styling', category: 'Editorial', src: '/images/unzela-09.jpg' },
  { title: 'Floral Editorial', category: 'Editorial', src: '/images/unzela-10.jpg' },
]

const services = [
  { n: '01', title: 'Bridal Makeup', text: 'A considered, personalized look for your wedding day and the moments around it.', icon: Gem },
  { n: '02', title: 'Engagement Makeup', text: 'Camera-ready beauty for your engagement, celebrations and pre-wedding events.', icon: Heart },
  { n: '03', title: 'Special Occasion', text: 'Polished makeup for parties, receptions and meaningful celebrations.', icon: Sparkles },
  { n: '04', title: 'Editorial & Photoshoot', text: 'Creative beauty looks for portraits, content and photoshoot concepts.', icon: Camera },
]

const faqs = [
  ['How do I enquire about an appointment?', 'Complete the appointment enquiry form or contact Unzela directly by phone or Instagram. Your request is an enquiry, not a confirmed booking.'],
  ['Where is the studio located?', 'Unzela’s Makeup Artistry is listed at 4222 Dixie Rd, Mississauga, ON L4W 1M6, Canada. Please contact the artist to confirm appointment details before travelling.'],
  ['What services can I enquire about?', 'You can enquire about bridal, engagement, special occasion, reception and editorial makeup. Availability and exact service details should be confirmed directly.'],
  ['How far in advance should I enquire for bridal makeup?', 'For important dates, reaching out as early as possible is recommended. Share your event date and location in the enquiry form so availability can be discussed.'],
  ['Can I ask about group bookings?', 'Yes. Include the number of people, event date and location in the message field so the artist can respond with suitable details.'],
]

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.75, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Services', '#services'], ['The process', '#process'], ['Gallery', '#gallery'], ['Reviews', '#reviews'], ['Contact', '#contact']]
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])
  return <header className="header">
    <a className="brand" href="#home" onClick={() => setOpen(false)}><span className="brand-monogram" aria-hidden="true">U</span><span className="brand-wordmark">UNZELA’S<small>MAKEUP ARTISTRY</small></span></a>
    <nav className="desktop-nav">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
    <div className="header-right"><span className="location-pill"><MapPin size={14}/> Mississauga, ON</span><a className="button button-small" href="#appointment">Book now <ArrowUpRight size={15}/></a></div>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={17}/></a>)}<a className="button" href="#appointment" onClick={() => setOpen(false)}>Book an appointment <ArrowRight size={16}/></a><p>Mississauga · Ontario · Canada</p></motion.nav>}</AnimatePresence>
  </header>
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><span className="eyebrow"><i/> {eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-bg-orb orb-one"/><div className="hero-bg-orb orb-two"/>
    <ThreeBackdrop/>
    <div className="hero-content">
      <Reveal><span className="eyebrow"><i/> MAKEUP ARTISTRY · MISSISSAUGA, CANADA</span></Reveal>
      <Reveal delay={0.08}><h1>Beauty,<br/><em>reimagined.</em></h1></Reveal>
      <Reveal delay={0.16}><p className="hero-copy">Thoughtful makeup artistry for your most meaningful moments. A look that feels beautifully, unmistakably you.</p></Reveal>
      <Reveal delay={0.23}><div className="hero-actions"><a className="button" href="#appointment">Enquire about your date <ArrowUpRight size={17}/></a><a className="text-link" href="#gallery">Explore the gallery <ArrowRight size={16}/></a></div></Reveal>
      <Reveal delay={0.3}><div className="hero-note"><span className="note-line"/><span>BRIDAL · OCCASION · EDITORIAL</span></div></Reveal>
    </div>
    <div className="hero-image-wrap">
      <div className="hero-image-halo"/>
      <img className="hero-image" src="/images/unzela-01.jpg" alt="Makeup artistry portrait from Unzela’s supplied portfolio" />
      <div className="image-caption"><span className="caption-dot"/><span>THE ART OF YOUR MOMENT</span><ArrowUpRight size={15}/></div>
      <div className="floating-pearl pearl-a"/><div className="floating-pearl pearl-b"/><div className="floating-pearl pearl-c"/>
    </div>
    <a className="scroll-cue" href="#about"><span/> SCROLL TO DISCOVER</a>
    <div className="hero-side-label">BEAUTY IS PERSONAL — ALWAYS</div>
  </section>
}

function About() {
  return <section className="section about-section" id="about"><div className="about-grid">
    <Reveal className="about-visual"><div className="about-photo-frame"><img src="/images/unzela-04.jpg" alt="Traditional bridal makeup from Unzela’s supplied portfolio" /></div><div className="about-stamp"><Sparkles/><span>MADE FOR<br/>YOUR MOMENT</span></div><div className="about-orbit"/></Reveal>
    <div className="about-copy"><SectionHeading eyebrow="A PERSONAL APPROACH" title={<>Your beauty.<br/><em>Your signature.</em></>} copy="Makeup is more than a finished look. It is the feeling of being seen, celebrated and completely yourself."/><Reveal delay={0.12}><p>At Unzela’s Makeup Artistry, every appointment begins with listening. The goal is to create a look that complements your style, your occasion and the way you want to feel.</p><p>From meaningful celebrations to the moments captured forever, the details matter — and your individuality comes first.</p><a className="text-link dark-link" href="#appointment">Let’s talk about your look <ArrowUpRight size={16}/></a></Reveal></div>
  </div></section>
}

function WhyChoose() {
  const items = [
    [Sparkles, 'Personalized beauty', 'A look shaped around your preferences, occasion and personal style.'],
    [Gem, 'Detail-led artistry', 'Thoughtful attention to the little details that bring the complete look together.'],
    [Heart, 'A welcoming experience', 'A considered, comfortable approach from your first enquiry to your event.'],
    [Camera, 'Made for the moment', 'Beauty that feels special in person and photographs beautifully.'],
  ]
  return <section className="section why-section"><div className="section-top"><SectionHeading eyebrow="THE UNZELA EXPERIENCE" title={<>Why choose <em>us?</em></>} copy="A thoughtful approach to beauty, with your comfort and individuality at the centre."/></div><div className="benefit-grid">{items.map(([Icon, title, text], i) => <Reveal key={title} delay={i * .07}><article className="benefit-card"><div className="benefit-icon"><Icon size={22}/></div><span className="card-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p><div className="card-glow"/></article></Reveal>)}</div></section>
}

function Services() {
  return <section className="section services-section" id="services"><div className="services-head"><SectionHeading eyebrow="THE SIGNATURE MENU" title={<>Beauty for every <em>occasion.</em></>} copy="Explore the artistry categories and get in touch to discuss the details of your look."/></div><div className="service-grid">{services.map((s, i) => <Reveal key={s.n} delay={i * .07}><article className="service-card"><div className="service-top"><span>{s.n} / SERVICE</span><s.icon size={23}/></div><h3>{s.title}</h3><p>{s.text}</p><a href="#appointment" aria-label={`Enquire about ${s.title}`}><span>Enquire about this service</span><ArrowUpRight size={17}/></a><div className="service-watermark">{s.n}</div></article></Reveal>)}</div></section>
}


function BookingProcess() {
  const steps = [
    ['01', 'Share your occasion', 'Tell Unzela about your event, date, location and the kind of look you have in mind.'],
    ['02', 'Discuss your look', 'Connect directly to discuss inspiration, service details and availability.'],
    ['03', 'Confirm the details', 'Once everything is agreed, confirm the appointment details directly with Unzela.'],
  ]
  return <section className="section process-section" id="process">
    <div className="process-heading"><SectionHeading eyebrow="A SIMPLE, PERSONAL PROCESS" title={<>From first note to<br/><em>your special day.</em></>} copy="A few clear steps to make your makeup enquiry feel easy and considered."/></div>
    <div className="process-grid">{steps.map(([n,title,copy],i)=><Reveal key={n} delay={i*.07}><article className="process-card"><span className="process-number">{n}</span><div className="process-rule"/><h3>{title}</h3><p>{copy}</p></article></Reveal>)}</div>
    <a className="text-link dark-link" href="#appointment">Start an appointment enquiry <ArrowUpRight size={16}/></a>
  </section>
}

function Gallery() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const filters = ['All', 'Bridal', 'Occasion', 'Editorial']
  const shown = useMemo(() => filter === 'All' ? photos : photos.filter(p => p.category === filter), [filter])
  return <section className="section gallery-section" id="gallery"><div className="gallery-head"><SectionHeading eyebrow="THE PORTFOLIO" title={<>A gallery of <em>moments.</em></>} copy="A visual moodboard for the artistry, details and beauty that make every occasion personal."/></div><div className="gallery-filters">{filters.map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div><motion.div layout className="gallery-grid">{shown.map((p, i) => <motion.button layout key={p.title} className={`gallery-item gallery-item-${i % 3}`} onClick={() => setSelected(p)} whileHover={{ y: -7 }}><img src={p.src} alt={`${p.category} makeup inspiration: ${p.title}`} loading="lazy"/><span className="gallery-overlay"><span><small>{p.category}</small><strong>{p.title}</strong></span><span className="gallery-arrow"><ArrowUpRight/></span></span></motion.button>)}</motion.div><p className="gallery-disclaimer">Portfolio photographs supplied for Unzela’s Makeup Artistry.</p>
    <AnimatePresence>{selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><button className="lightbox-close" aria-label="Close image"><X/></button><motion.img src={selected.src} alt={selected.title} initial={{ scale: .94 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}/><span>{selected.title} · {selected.category}</span></motion.div>}</AnimatePresence>
  </section>
}

function Compliments() {
  return <section className="compliment-section"><div className="compliment-inner"><Reveal><span className="eyebrow"><i/> THE LITTLE DETAILS</span><h2>Beauty is in the<br/><em>feeling.</em></h2><p>From the first conversation to the final finishing touch, every detail is part of your experience.</p></Reveal><div className="compliment-list">{[['01','A thoughtful consultation','Your preferences and inspiration come first.'],['02','A look that feels like you','Personal style leads every creative decision.'],['03','Care in every detail','A considered approach from start to finish.'],['04','A moment worth remembering','For celebrations, portraits and everything between.']].map(([n,t,d],i)=><Reveal key={n} delay={i*.06}><div className="compliment-row"><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></div></Reveal>)}</div></div></section>
}

function Reviews() {
  const reviews = [
    ['“Add your genuine client review here. Replace this sample with the client’s exact words and permission.”', 'Client review placeholder', 'BRIDAL MAKEUP'],
    ['“A second review can share what the appointment experience felt like, from consultation to finished look.”', 'Client review placeholder', 'SPECIAL OCCASION'],
    ['“Use authentic feedback that reflects the artist’s real service and the client’s own experience.”', 'Client review placeholder', 'MAKEUP EXPERIENCE'],
  ]
  return <section className="section reviews-section" id="reviews"><SectionHeading eyebrow="KIND WORDS" title={<>The experience, in <em>their words.</em></>} copy="A little space for the people who have trusted Unzela with their special moments."/><div className="review-grid">{reviews.map(([quote,name,tag],i)=><Reveal key={i} delay={i*.08}><article className="review-card"><div className="stars" aria-label="Decorative rating placeholder"><Star/><Star/><Star/><Star/><Star/></div><p>{quote}</p><div className="review-person"><span className="review-avatar">{String(i+1).padStart(2,'0')}</span><div><strong>{name}</strong><small>{tag} · PLACEHOLDER</small></div></div></article></Reveal>)}</div><p className="gallery-disclaimer">These are clearly marked placeholders, not verified customer testimonials or ratings.</p></section>
}

function FAQ() {
  const [active, setActive] = useState(0)
  return <section className="section faq-section"><div className="faq-grid"><div><SectionHeading eyebrow="GOOD TO KNOW" title={<>A few things,<br/><em>answered.</em></>} copy="Have another question? Reach out directly and we’ll help you find the right information."/><a className="text-link dark-link" href={`tel:${phone}`}>Call +1 416 451 0478 <ArrowUpRight size={16}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${active===i?'open':''}`} key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span><ChevronDown size={19}/></button><AnimatePresence initial={false}>{active===i&&<motion.div className="faq-answer" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>
}

function JournalInstagram() {
  return <section className="section journal-section"><div className="journal-card"><div><span className="eyebrow"><i/> BEAUTY NOTES</span><h2>Inspiration for<br/><em>your next look.</em></h2><p>A space for beauty ideas, occasion inspiration and the details that make a look your own.</p><a className="text-link dark-link" href={instagram} target="_blank" rel="noreferrer">Explore on Instagram <ArrowUpRight size={16}/></a></div><div className="journal-art"><div className="journal-ring"/><div className="journal-orb"/><span>THE BEAUTY<br/>JOURNAL</span><Sparkles/></div></div><div className="insta-strip"><div><Instagram size={21}/><span><small>FOLLOW ALONG</small><strong>@unzela_artistry</strong></span></div><a className="button button-outline" href={instagram} target="_blank" rel="noreferrer">Visit Instagram <ArrowUpRight size={16}/></a></div></section>
}

function Location() {
  return <section className="section location-section"><div className="location-copy"><SectionHeading eyebrow="FIND THE STUDIO" title={<>A beauty address<br/><em>in Mississauga.</em></>} copy="Planning your visit? Find the listed studio address and get directions before your appointment."/><div className="address-row"><span className="address-icon"><MapPin/></span><div><small>STUDIO ADDRESS</small><strong>{address}</strong></div></div><a className="button" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17}/></a></div><div className="map-frame"><iframe title="Map showing Unzela’s Makeup Artistry address" src="https://www.google.com/maps?q=4222%20Dixie%20Rd%2C%20Mississauga%2C%20ON%20L4W%201M6%2C%20Canada&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-label"><MapPin size={17}/><span>MISSISSAUGA, ONTARIO</span></div></div></section>
}

function Appointment() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({name:'',email:'',phone:'',service:'Bridal Makeup',date:'',location:'',message:''})
  const update = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = e => {
    e.preventDefault()
    const message = `Hello Unzela’s Makeup Artistry, I would like to enquire about an appointment.\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nEvent date: ${form.date || 'Not specified'}\nEvent location: ${form.location || 'Not specified'}\nMessage: ${form.message || 'None'}\n\nPlease let me know about availability and next steps.`
    setSent(true)
    window.open(`https://wa.me/14164510478?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <section className="section appointment-section" id="appointment"><div className="appointment-intro"><span className="eyebrow"><i/> YOUR MOMENT STARTS HERE</span><h2>Let’s create<br/><em>your look.</em></h2><p>Tell us a little about your occasion. Send an enquiry and the details can be confirmed directly with Unzela.</p><div className="appointment-contact"><a href={`tel:${phone}`}><Phone size={17}/> +1 416-451-0478</a><a href={instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> @unzela_artistry</a></div><div className="appointment-orb"/></div><form className="booking-form" onSubmit={submit}><div className="form-heading"><span>APPOINTMENT ENQUIRY</span><Sparkles size={18}/></div><div className="form-row"><label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" required/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><div className="form-row"><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="+1..." required/></label><label>Makeup service<select name="service" value={form.service} onChange={update}><option>Bridal Makeup</option><option>Engagement Makeup</option><option>Special Occasion Makeup</option><option>Editorial / Photoshoot</option><option>Other / Not sure yet</option></select></label></div><div className="form-row"><label>Event date<input type="date" name="date" value={form.date} onChange={update}/></label><label>Event location<input name="location" value={form.location} onChange={update} placeholder="City or venue"/></label></div><label>Tell us about your plans<textarea name="message" value={form.message} onChange={update} placeholder="Share your event details, inspiration or questions..." rows="4"/></label><button className="button form-submit" type="submit">Send appointment enquiry <Send size={16}/></button><p className="form-note"><Check size={13}/> WhatsApp opens with your enquiry details. Review and send the message to contact Unzela; your appointment is not confirmed until details are agreed directly.</p>{sent&&<p className="form-note">If WhatsApp does not open, contact Unzela by phone or Instagram.</p>}</form></section>
}

function Footer() {
  return <footer className="footer" id="contact"><div className="footer-top"><div className="footer-brand"><a className="brand" href="#home"><span className="brand-monogram" aria-hidden="true">U</span><span className="brand-wordmark">UNZELA’S<small>MAKEUP ARTISTRY</small></span></a><p>Thoughtful artistry for the moments<br/>you want to remember.</p></div><div className="footer-col"><small>EXPLORE</small><a href="#about">About</a><a href="#services">Services</a><a href="#process">The process</a><a href="#gallery">Gallery</a><a href="#reviews">Reviews</a></div><div className="footer-col"><small>GET IN TOUCH</small><a href={`tel:${phone}`}>+1 416-451-0478</a><a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div><div className="footer-col footer-address"><small>VISIT</small><p>{address}</p><a href="#appointment">Enquire about an appointment ↗</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Unzela’s Makeup Artistry</span><span>MADE WITH CARE · MISSISSAUGA, CANADA</span><a href="#home">BACK TO TOP ↑</a></div></footer>
}

export default function App() {
  useEffect(() => {
    let lenis
    let raf
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true })
      const tick = time => { lenis?.raf(time); raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }).catch(() => {})
    return () => { if (raf) cancelAnimationFrame(raf); lenis?.destroy() }
  }, [])
  return <><Header/><main><Hero/><About/><WhyChoose/><Services/><BookingProcess/><Gallery/><Compliments/><Reviews/><FAQ/><JournalInstagram/><Location/><Appointment/><section className="final-cta"><div className="cta-glow"/><span className="eyebrow"><i/> A LITTLE MAGIC, A LOT OF YOU</span><h2>Your moment.<br/><em>Your kind of beautiful.</em></h2><a className="button" href="#appointment">Let’s make it memorable <ArrowUpRight size={17}/></a><div className="cta-pearl"/></section></main><Footer/><a className="mobile-book" href="#appointment"><CalendarDays size={17}/> Enquire now</a></>
}