import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Menu, X, Instagram,
  MapPin, Phone, Heart, Plus, Minus,
  CakeSlice, Sparkles, MessageCircle
} from "lucide-react";

const WHATSAPP = "2348055212129";

const waLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

// Replace sample products and images with verified bakery products.
const products = [
  {
    id: 1,
    name: "The Celebration Cake",
    category: "Birthday Cakes",
    price: "Request a quote",
    description: "A beautiful centrepiece for the moments worth celebrating. Custom designs and flavours available.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    tag: "CUSTOM FAVOURITE"
  },
  {
    id: 2,
    name: "Velvet Bloom",
    category: "Celebration Cakes",
    price: "Request a quote",
    description: "Soft, elegant details and a little something special for your celebration.",
    image: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=1000&q=85",
    tag: "SIGNATURE STYLE"
  },
  {
    id: 3,
    name: "Golden Hour Cookies",
    category: "Cookies",
    price: "Request a quote",
    description: "A sweet little treat, perfect for sharing or keeping all to yourself.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85",
    tag: "FRESHLY BAKED"
  },
  {
    id: 4,
    name: "The Little Indulgence",
    category: "Cupcakes",
    price: "Request a quote",
    description: "Delicate individual treats for gifting, gatherings and everyday joy.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=85",
    tag: "MADE FOR SHARING"
  },
  {
    id: 5,
    name: "Chocolate Reverie",
    category: "Celebration Cakes",
    price: "Request a quote",
    description: "A rich-looking chocolate creation made for the centre of the table.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
    tag: "CHOCOLATE LOVERS"
  },
  {
    id: 6,
    name: "A Sweet Gathering",
    category: "Cookies",
    price: "Request a quote",
    description: "A thoughtful assortment for gifting, hosting and sharing something sweet.",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1000&q=85",
    tag: "GIFTING"
  }
];

const categories = [
  "All treats",
  "Birthday Cakes",
  "Celebration Cakes",
  "Cupcakes",
  "Cookies"
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Browse our treats or complete the custom cake enquiry form. WhatsApp will open with your details ready to send. Our team will discuss availability and pricing."
  },
  {
    q: "How far in advance should I order?",
    a: "Lead times depend on the design and date. Contact us with your preferred date so we can confirm availability."
  },
  {
    q: "Do you offer delivery?",
    a: "Contact us on WhatsApp with your delivery location to confirm availability and any applicable delivery fee."
  },
  {
    q: "Can I request a completely custom design?",
    a: "Yes. Share your inspiration, preferred colours, occasion and other details. Our team will discuss the possibilities with you."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All treats");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [faqOpen, setFaqOpen] = useState(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    occasion: "Birthday",
    date: "",
    size: "",
    flavour: "",
    details: ""
  });

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All treats") return products;
    return products.filter(
      (product) => product.category === activeCategory
    );
  }, [activeCategory]);

  const closeMenu = () => setMenuOpen(false);

  const orderProduct = (product) => {
    const message = `Hello Folakemi Cakes & Cookies!

I'd love to enquire about an order.

Product: ${product.name}
Category: ${product.category}

Please share availability, sizes and pricing.

Thank you!`;

    window.open(
      waLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const submitCustom = (event) => {
    event.preventDefault();

    const message = `Hello Folakemi Cakes & Cookies!

I'd like to request a custom cake.

Name: ${form.name}
Phone: ${form.phone}
Occasion: ${form.occasion}
Required date: ${form.date || "To be discussed"}
Size: ${form.size || "Please advise"}
Flavour: ${form.flavour || "Please advise"}
Design and additional details: ${form.details || "I'd like to discuss the design."}

Please let me know availability and pricing.

Thank you!`;

    window.open(
      waLink(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <div className="announcement">
        A little sweetness goes a long way
        <span>✳</span>
        Made with care in Lagos
      </div>

      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">F<span>✳</span></span>
          <span className="brand-name">
            Folakemi
            <small>CAKES & COOKIES</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#shop" onClick={closeMenu}>Our treats</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            className="nav-order mobile-order"
            href={waLink("Hello Folakemi Cakes & Cookies! I'd like to make an enquiry.")}
            target="_blank"
            rel="noreferrer"
          >
            Order on WhatsApp <ArrowUpRight size={15} />
          </a>
        </nav>

        <a
          className="nav-order desktop-order"
          href={waLink("Hello Folakemi Cakes & Cookies! I'd like to make an enquiry.")}
          target="_blank"
          rel="noreferrer"
        >
          Order on WhatsApp <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              THE ART OF A SWEETER MOMENT
            </div>

            <h1>
              Every celebration deserves
              <em> something beautiful.</em>
            </h1>

            <p>
              Thoughtfully crafted cakes, cookies and sweet creations
              made to turn life's special moments into lasting memories.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#shop">
                Explore our treats <ArrowUpRight size={16} />
              </a>

              <a className="text-link" href="#story">
                A little about us <ArrowDown size={15} />
              </a>
            </div>

            <div className="hero-note">
              <span className="note-star">✳</span>
              <span>
                MADE WITH LOVE<br />
                <b>BAKED TO BE REMEMBERED</b>
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1500&q=90"
              alt="Elegant celebration cake"
            />
            <div className="hero-stamp">
              <span>BAKED</span>
              <b>with</b>
              <span>LOVE</span>
              <i>✳</i>
            </div>
            <div className="image-caption">
              A little joy, in every slice.
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <span>CELEBRATE THE EVERYDAY</span>
          <i>✳</i>
          <span>MAKE THE MOMENT SWEETER</span>
          <i>✳</i>
          <span>SHARE SOMETHING LOVELY</span>
        </section>

        {/* SHOP */}
        <section className="section shop-section" id="shop">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                A TASTE OF FOLAKEMI
              </div>
              <h2>Find your <em>sweet thing.</em></h2>
            </div>

            <p>
              From the first birthday candle to the just-because treat,
              there's a little something for every kind of moment.
            </p>
          </div>

          <div className="category-row">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category active"
                    : "category"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  className="product-image"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`View ${product.name}`}
                >
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">{product.tag}</span>
                  <span className="product-quick">
                    View details <ArrowUpRight size={15} />
                  </span>
                </button>

                <div className="product-info">
                  <div>
                    <span className="product-category">
                      {product.category}
                    </span>
                    <h3>{product.name}</h3>
                    <span className="product-price">
                      {product.price}
                    </span>
                  </div>

                  <button
                    className="round-arrow"
                    onClick={() => orderProduct(product)}
                    aria-label={`Enquire about ${product.name}`}
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="catalogue-note">
            Displayed creations are inspiration examples.
            Contact us for current designs, availability and pricing.
          </p>
        </section>

        {/* CUSTOM CAKE BANNER */}
        <section className="custom-banner">
          <div className="custom-photo">
            <img
              src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful custom decorated cake"
            />
          </div>

          <div className="custom-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              MADE JUST FOR YOU
            </div>

            <h2>Dream it. <em>We'll bake it.</em></h2>

            <p>
              Have a picture in mind? Tell us about the occasion,
              your favourite flavours and the cake you've been dreaming of.
              Let's make it yours.
            </p>

            <a href="#custom-order" className="button button-light">
              Create a custom order <ArrowUpRight size={16} />
            </a>

            <span className="custom-flourish">✳</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section story-section" id="story">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1100&q=85"
              alt="Warm bakery kitchen"
            />
            <div className="story-image-label">
              A LITTLE CARE IN EVERY CREATION
            </div>
          </div>

          <div className="story-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              THE HEART BEHIND THE BAKES
            </div>

            <h2>Good things are <em>made with feeling.</em></h2>

            <p>
              At Folakemi Cakes & Cookies, we believe the sweetest
              memories deserve something special. Every order is an
              opportunity to bring a little more joy to a birthday,
              a gathering or an ordinary day.
            </p>

            <p>
              We're here for the big milestones and the small reasons
              to celebrate. One thoughtful bake at a time.
            </p>

            <a href="#contact" className="text-link">
              Come say hello <ArrowUpRight size={15} />
            </a>

            <div className="signature">
              Folakemi <span>✳</span>
            </div>
          </div>
        </section>

        {/* BRAND VALUES */}
        <section className="values-section">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            THE LITTLE THINGS MATTER
          </div>

          <h2>
            Thoughtful from <em>first look to last bite.</em>
          </h2>

          <div className="values-grid">
            <div className="value">
              <span className="value-icon"><Heart /></span>
              <h3>Made with care</h3>
              <p>
                Every detail deserves attention, from the finish
                to the final flourish.
              </p>
            </div>

            <div className="value">
              <span className="value-icon"><CakeSlice /></span>
              <h3>Made for your moment</h3>
              <p>
                Tell us what you're celebrating and let's create
                something that feels yours.
              </p>
            </div>

            <div className="value">
              <span className="value-icon"><Sparkles /></span>
              <h3>A little extra lovely</h3>
              <p>
                Because the details can turn a sweet treat
                into a lasting memory.
              </p>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="section gallery-section" id="gallery">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                THE SWEET LITTLE DETAILS
              </div>
              <h2>A feast for <em>the eyes.</em></h2>
            </div>

            <p>
              A peek at the kind of sweetness we're here to make.
              Follow along for more creations and updates.
            </p>
          </div>

          <div className="gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=900&q=85"
              alt="Cupcakes"
            />
            <img
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=85"
              alt="Fresh cookies"
            />
            <img
              src="https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=900&q=85"
              alt="Celebration cake"
            />
            <img
              src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85"
              alt="Sweet treats"
            />
          </div>

          <p className="catalogue-note">
            Photography is illustrative and should be replaced
            with Folakemi's own work before launch.
          </p>
        </section>

        {/* CUSTOM ORDER FORM */}
        <section className="custom-order-section" id="custom-order">
          <div className="custom-order-intro">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              LET'S MAKE IT A MOMENT
            </div>

            <h2>
              Tell us what <em>you're dreaming of.</em>
            </h2>

            <p>
              Share a few details and we'll open a WhatsApp conversation
              with your request ready to send. We'll confirm availability
              and pricing with you.
            </p>

            <div className="form-side-note">
              <MessageCircle size={18} />
              No payment is taken on this website. Your order is
              confirmed directly with our team on WhatsApp.
            </div>
          </div>

          <form className="order-form" onSubmit={submitCustom}>
            <div className="form-title">
              Your custom cake enquiry <span>✳</span>
            </div>

            <div className="form-row">
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="How should we address you?"
                />
              </label>

              <label>
                Phone number
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Your contact number"
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                What's the occasion?
                <select
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                >
                  <option>Birthday</option>
                  <option>Wedding</option>
                  <option>Anniversary</option>
                  <option>Graduation</option>
                  <option>Baby shower</option>
                  <option>Other celebration</option>
                </select>
              </label>

              <label>
                When do you need it?
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                Preferred size
                <input
                  value={form.size}
                  onChange={(e) => setForm({ ...form, size: e.target.value })}
                  placeholder="e.g. 6 inches, 2 tiers"
                />
              </label>

              <label>
                Flavour preference
                <input
                  value={form.flavour}
                  onChange={(e) => setForm({ ...form, flavour: e.target.value })}
                  placeholder="e.g. vanilla, chocolate"
                />
              </label>
            </div>

            <label>
              Tell us a little more
              <textarea
                rows="4"
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Design ideas, colours, servings, inspiration..."
         />
            </label>

            <button type="submit" className="submit-button">
              Send custom cake request
              <ArrowUpRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-heading">
          <span className="eyebrow">NEED TO KNOW</span>
          <h2>Frequently asked questions</h2>
          <p>A few helpful answers before you place your order.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button
                className="faq-question"
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
              >
                <span>{faq.question}</span>
                {openFaq === index ? <Minus size={18} /> : <Plus size={18} />}
              </button>

              {openFaq === index && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-content">
          <span className="eyebrow">LET'S MAKE SOMETHING SPECIAL</span>
          <h2>Your next celebration deserves a beautiful cake.</h2>
          <p>
            From intimate celebrations to grand occasions, let's create
            something worth remembering.
          </p>
          <a
            href={waLink("Hello Folakemi Cakes & Cookies. I'd like to make an enquiry.")}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Chat with us on WhatsApp
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <h3>Folakemi</h3>
          <span>CAKES & COOKIES</span>
          <p>Thoughtfully made. Beautifully enjoyed.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#menu">Our cakes</a>
          <a href="#about">Our story</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <p>2B, Community Road, Akoka, Lagos</p>
          <a href="tel:+2348055212129">+234 805 521 2129</a>
          <a
            href={waLink("Hello, I'd like to enquire about your cakes.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Folakemi Cakes & Cookies.</span>
          <span>Made with care in Lagos, Nigeria.</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={waLink("Hello Folakemi Cakes & Cookies!")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>

      {selectedProduct && (
        <div
          className="product-modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={22} />
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-content">
              <span className="eyebrow">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>

              <a
                href={waLink(
                  `Hello, I'm interested in ${selectedProduct.name}. Please share more details and pricing.`
                )}
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Enquire on WhatsApp
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
