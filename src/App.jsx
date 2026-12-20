import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Instagram, MapPin, Phone, Clock3, Heart, Plus, Minus, CakeSlice, Cookie, Sparkles, MessageCircle, ChevronDown } from 'lucide-react';

const WHATSAPP = '2348055212129';
const waLink = (message) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

// Replace these sample products, descriptions and images with the bakery's verified catalogue.
const products = [
  { id: 1, name: 'The Celebration Cake', category: 'Birthday Cakes', price: 'Request a quote', description: 'A beautiful centrepiece for the moments worth celebrating. Custom designs and flavours available.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85', tag: 'CUSTOM FAVOURITE' },
  { id: 2, name: 'Velvet Bloom', category: 'Celebration Cakes', price: 'Request a quote', description: 'Soft, elegant details and a little something special for your celebration.', image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=1000&q=85', tag: 'SIGNATURE STYLE' },
  { id: 3, name: 'Golden Hour Cookies', category: 'Cookies', price: 'Request a quote', description: 'A sweet little treat, perfect for sharing or keeping all to yourself.', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85', tag: 'FRESHLY BAKED' },
  { id: 4, name: 'The Little Indulgence', category: 'Cupcakes', price: 'Request a quote', description: 'Delicate individual treats for gifting, gatherings and everyday joy.', image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=85', tag: 'MADE FOR SHARING' },
  { id: 5, name: 'Chocolate Reverie', category: 'Celebration Cakes', price: 'Request a quote', description: 'A rich-looking chocolate creation made for the centre of the table.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85', tag: 'CHOCOLATE LOVERS' },
  { id: 6, name: 'A Sweet Gathering', category: 'Cookies', price: 'Request a quote', description: 'A thoughtful assortment for gifting, hosting and sharing something sweet.', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1000&q=85', tag: 'GIFTING' },
];
const categories = ['All treats', 'Birthday Cakes', 'Celebration Cakes', 'Cupcakes', 'Cookies'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All treats');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', occasion: 'Birthday', date: '', size: '', flavour: '', details: '' });
  const [faqOpen, setFaqOpen] = useState(0);
  const visibleProducts = useMemo(() => activeCategory === 'All treats' ? products : products.filter(p => p.category === activeCategory), [activeCategory]);

  const orderProduct = (product) => {
    const msg = `Hello Folakemi Cakes & Cookies! I'd love to enquire about an order.\n\nProduct: ${product.name}\nCategory: ${product.category}\nPlease share availability, sizes and pricing. Thank you!`;
    window.open(waLink(msg), '_blank', 'noopener,noreferrer');
  };
  const submitCustom = (e) => {
    e.preventDefault();
    const msg = `Hello Folakemi Cakes & Cookies! I'd like to request a custom cake.\n\nName: ${form.name}\nPhone: ${form.phone}\nOccasion: ${form.occasion}\nRequired date: ${form.date || 'To be discussed'}\nSize: ${form.size || 'Please advise'}\nFlavour: ${form.flavour || 'Please advise'}\nDesign / additional details: ${form.details || 'I would like to discuss the design.'}\n\nPlease let me know availability and pricing. Thank you!`;
    window.open(waLink(msg), '_blank', 'noopener,noreferrer');
  };
  const closeMenu = () => setMenuOpen(false);

  return <>
    <div className="announcement">A little sweetness goes a long way <span>✳</span> Made with care in Lagos</div>
    <header className="header">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">F<span>✳</span></span><span className="brand-name">Folakemi<small>CAKES & COOKIES</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#shop" onClick={closeMenu}>Our treats</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#gallery" onClick={closeMenu}>Gallery</a><a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-order mobile-order" href={waLink('Hello Folakemi Cakes & Cookies! I would like to make an enquiry.')} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowUpRight size={15}/></a>
      </nav>
      <a className="nav-order desktop-order" href={waLink('Hello Folakemi Cakes & Cookies! I would like to make an enquiry.')} target="_blank" rel="noreferrer">Order on WhatsApp <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE ART OF A SWEETER MOMENT</div><h1>Every celebration deserves <em>something beautiful.</em></h1><p>Thoughtfully crafted cakes, cookies and sweet creations made to turn life's special moments into lasting memories.</p><div className="hero-actions"><a className="button button-dark" href="#shop">Explore our treats <ArrowUpRight size={16}/></a><a className="text-link" href="#story">A little about us <ArrowDown size={15}/></a></div><div className="hero-note"><span className="note-star">✳</span><span>MADE WITH LOVE<br/><b>BAKED TO BE REMEMBERED</b></span></div></div>
        <div className="hero-visual"><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1500&q=90" alt="Beautiful celebration cake"/><div className="hero-stamp"><span>BAKED</span><b>with</b><span>LOVE</span><i>✳</i></div><div className="image-caption">A little joy, in every slice.</div></div>
      </section>

      <section className="intro-strip"><span>CELEBRATE THE EVERYDAY</span><i>✳</i><span>MAKE THE MOMENT SWEETER</span><i>✳</i><span>SHARE SOMETHING LOVELY</span></section>

      <section className="section shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> A TASTE OF FOLAKEMI</div><h2>Find your <em>sweet thing.</em></h2></div><p>From the first birthday candle to the just-because treat, there's a little something for every kind of moment.</p></div>
        <div className="category-row">{categories.map(c => <button key={c} className={activeCategory === c ? 'category active' : 'category'} onClick={() => setActiveCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{visibleProducts.map((p, i) => <article className="product-card" key={p.id}><button className="product-image" onClick={() => setSelectedProduct(p)} aria-label={`View ${p.name}`}><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><span className="product-quick">View details <ArrowUpRight size={15}/></span></button><div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3><span className="product-price">{p.price}</span></div><button className="round-arrow" onClick={() => orderProduct(p)} aria-label={`Enquire about ${p.name}`}><ArrowUpRight size={18}/></button></div></article>)}</div>
        <p className="catalogue-note">Our displayed creations are inspiration examples. Contact us for current designs, availability and pricing.</p>
      </section>

      <section className="custom-banner"><div className="custom-photo"><img src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1200&q=85" alt="Decorated custom cake"/></div><div className="custom-copy"><div className="eyebrow"><span className="eyebrow-line"/> MADE JUST FOR YOU</div><h2>Dream it. <em>We'll bake it.</em></h2><p>Have a picture in mind? Tell us about the occasion, your favourite flavours and the cake you've been dreaming of. Let's make it yours.</p><a href="#custom-order" className="button button-light">Create a custom order <ArrowUpRight size={16}/></a><span className="custom-flourish">✳</span></div></section>

      <section className="section story-section" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1100&q=85" alt="A warm baking kitchen"/><div className="story-image-label">A LITTLE CARE IN EVERY CREATION</div></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE HEART BEHIND THE BAKES</div><h2>Good things are <em>made with feeling.</em></h2><p>At Folakemi Cakes & Cookies, we believe the sweetest memories deserve something special. Every order is an opportunity to bring a little more joy to a birthday, a gathering or an ordinary day.</p><p>We're here for the big milestones and the small reasons to celebrate. One thoughtful bake at a time.</p><a href="#contact" className="text-link">Come say hello <ArrowUpRight size={15}/></a><div className="signature">Folakemi <span>✳</span></div></div></section>

      <section className="values-section"><div className="eyebrow"><span className="eyebrow-line"/> THE LITTLE THINGS MATTER</div><h2>Thoughtful from <em>first look to last bite.</em></h2><div className="values-grid"><div className="value"><span className="value-icon"><Heart/></span><h3>Made with care</h3><p>Every detail deserves attention, from the finish to the final flourish.</p></div><div className="value"><span className="value-icon"><CakeSlice/></span><h3>Made for your moment</h3><p>Tell us what you're celebrating and let's create something that feels yours.</p></div><div className="value"><span className="value-icon"><Sparkles/></span><h3>A little extra lovely</h3><p>Because the details can turn a sweet treat into a lasting memory.</p></div></div></section>

      <section className="section gallery-section" id="gallery"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE SWEET LITTLE DETAILS</div><h2>A feast for <em>the eyes.</em></h2></div><p>A peek at the kind of sweetness we're here to make. Follow along for more creations and updates.</p></div><div className="gallery-grid"><img src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=85" alt="Cupcakes"/><img src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85" alt="Fresh cookies"/><img src="https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=900&q=85" alt="Celebration cake"/><img src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85" alt="Sweet treats"/></div><p className="catalogue-note">Photography shown is illustrative and should be replaced with Folakemi's own work before launch.</p></section>

      <section className="custom-order-section" id="custom-order"><div className="custom-order-intro"><div className="eyebrow"><span className="eyebrow-line"/> LET'S MAKE IT A MOMENT</div><h2>Tell us what <em>you're dreaming of.</em></h2><p>Share a few details and we'll open a WhatsApp conversation with your request ready to send. We'll confirm availability and pricing with you.</p><div className="form-side-note"><MessageCircle size={18}/> No payment is taken on this website. Your order is confirmed directly with our team on WhatsApp.</div></div><form className="order-form" onSubmit={submitCustom}><div className="form-title">Your custom cake enquiry <span>✳</span></div><div className="form-row"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="How should we address you?"/></label><label>Phone number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Your contact number"/></label></div><div className="form-row"><label>What's the occasion?<select value={form.occasion} onChange={e=>setForm({...form,occasion:e.target.value})}><option>Birthday</option><option>Wedding</option><option>Anniversary</option><option>Graduation</option><option>Baby shower</option><option>Other celebration</option></select></label><label>When do you need it?<input type="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label></div><div className="form-row"><label>Preferred size<input value={form.size} onChange={e=>setForm({...form,size:e.target.value})} placeholder="e.g. 6 inches, 2 tiers"/></label><label>Flavour preference<input value={form.flavour} onChange={e=>setForm({...form,flavour:e.target.value})} placeholder="e.g. vanilla, chocolate"/></label></div><label>Tell us a little more<textarea rows="4" value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Design ideas, colours, servings, inspiration..."/></label><button className="button button-dark form-submit" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={16}/></button><small className="form-disclaimer">By continuing, WhatsApp will open so you can review and send your enquiry.</small></form></section>

      <section className="faq-section"><div><div className="eyebrow"><span className="eyebrow-line"/> GOOD TO KNOW</div><h2>A few little <em>answers.</em></h2></div><div className="faq-list">{[{q:'How do I place an order?',a:'Browse our treats or fill in the custom cake enquiry form. WhatsApp will open with your details so our team can discuss availability and pricing.'},{q:'How far in advance should I order?',a:'Lead times depend on the design and date. Please contact us with your preferred date so we can confirm what is possible.'},{q:'Do you offer delivery?',a:'Please contact us on WhatsApp with your delivery location to confirm availability and any applicable delivery fee.'},{q:'Can I request a completely custom design?',a:'Yes, send us your inspiration, preferred colours, occasion and other details. Our team will discuss the possibilities with you.'}].map((f,i)=><div className="faq-item" key={f.q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{f.q}</span>{faqOpen===i?<Minus size={17}/>:<Plus size={17}/>}</button>{faqOpen===i&&<p>{f.a}</p>}</div>)}</div></section>

      <section className="contact-cta" id="contact"><div className="eyebrow"><span className="eyebrow-line"/> YOUR NEXT SWEET MOMENT STARTS HERE</div><h2>Shall we make <em>something lovely?</em></h2><p>Tell us what you're celebrating. We'd love to hear from you.</p><a className="button button-light" href={waLink('Hello Folakemi Cakes & Cookies! I would love to make an enquiry.')} target="_blank" rel="noreferrer">Let's talk on WhatsApp <ArrowUpRight size={16}/></a></section>
    </main>

    <footer className="footer"><div className="footer-top"><a href="#home" className="brand footer-brand"><span className="brand-mark">F<span>✳</span></span><span className="brand-name">Folakemi<small>CAKES & COOKIES</small></span></a><p>Thoughtfully made sweetness<br/>for life's lovely moments.</p><div className="footer-social"><a href={waLink('Hello Folakemi Cakes & Cookies!')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a href="#gallery" aria-label="Instagram"><Instagram/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Folakemi Cakes & Cookies</span><span><MapPin size={13}/> 2B, Community Road, Akoka, Lagos</span><a href="tel:+2348055212129"><Phone size={13}/> +234 805 521 2129</a><span>Made with care in Lagos <i>✳</i></span></div></footer>

    <a className="floating-wa" href={waLink('Hello Folakemi Cakes & Cookies! I would like to make an enquiry.')} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><MessageCircle size={21}/><span>Let's chat</span></a>

    {selectedProduct && <div className="modal-backdrop" onClick={()=>setSelectedProduct(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedProduct(null)} aria-label="Close"><X/></button><img src={selectedProduct.image} alt={selectedProduct.name}/><div className="modal-copy"><span className="product-category">{selectedProduct.category}</span><h2>{selectedProduct.name}</h2><p>{selectedProduct.description}</p><span className="product-price">{selectedProduct.price}</span><button className="button button-dark" onClick={()=>orderProduct(selectedProduct)}>Enquire on WhatsApp <ArrowUpRight size={16}/></button></div></div></div>}
  </>;
}

export default App;
