import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/helpers';
import '../styles/hero.css';

const FEATURED_PRODUCTS = Object.values(PRODUCTS)
  .map(([product]) => product)
  .filter((product) => product?.image);
const PHOTOS = [
  ...CATEGORIES.map(({ image }) => image),
  ...FEATURED_PRODUCTS.map(({ image }) => image),
  '/images/products/chicken.jpg',
];
const CARD_COUNT = PHOTOS.length * 4;
const FULL_CIRCLE = 2 * Math.PI;
const CARD_STEP = FULL_CIRCLE / CARD_COUNT;
const CULL_ANGLE = 54 * Math.PI / 180;

export default function VertexHero({ onProductInfo }) {
  const orbit = useRef(null);
  const hero = useRef(null);
  const sample = useRef(null);
  const phase = useRef(-CARD_STEP / 3);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = FEATURED_PRODUCTS[featuredIndex];
  const previousFeaturedIndex = useRef(featuredIndex);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let inView = false;

    function syncRotation() {
      window.clearInterval(timer);
      if (inView && !reducedMotion.matches && !document.hidden) {
        timer = window.setInterval(() => {
          setFeaturedIndex((index) => (index + 1) % FEATURED_PRODUCTS.length);
        }, 2000);
      }
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncRotation();
    });
    visibility.observe(hero.current);
    reducedMotion.addEventListener('change', syncRotation);
    document.addEventListener('visibilitychange', syncRotation);

    return () => {
      window.clearInterval(timer);
      visibility.disconnect();
      reducedMotion.removeEventListener('change', syncRotation);
      document.removeEventListener('visibilitychange', syncRotation);
    };
  }, []);

  useLayoutEffect(() => {
    if (featuredIndex === previousFeaturedIndex.current) return;
    previousFeaturedIndex.current = featuredIndex;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animation = sample.current.animate(
      [
        { opacity: 0.72, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 480, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
    return () => animation.cancel();
  }, [featuredIndex]);

  useLayoutEffect(() => {
    const track = orbit.current;
    const cards = Array.from(track.children);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastTime;
    let radius;
    let inView = false;

    function placeCards() {
      cards.forEach((card, index) => {
        const angle = (index * CARD_STEP + phase.current + 3 * Math.PI) % FULL_CIRCLE - Math.PI;
        const visible = Math.abs(angle) < CULL_ANGLE;
        card.style.visibility = visible ? 'visible' : 'hidden';
        if (visible) {
          // The cards sit tangent to the cylinder and face its centre.
          const x = radius * Math.sin(angle);
          const z = radius * (1 - Math.cos(angle));
          card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`;
        }
      });
    }

    function tick(now) {
      if (lastTime !== undefined) {
        const elapsed = Math.min(now - lastTime, 50);
        phase.current = (phase.current - elapsed * .000065) % FULL_CIRCLE;
      }
      lastTime = now;
      placeCards();
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (inView && !reducedMotion.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    }

    function measure() {
      radius = Math.min(720, Math.max(390, track.clientWidth * .59));
      placeCards();
    }

    const size = new ResizeObserver(measure);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    measure();
    size.observe(track);
    visibility.observe(track);
    reducedMotion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  return (
    <section className="market-hero" aria-labelledby="market-hero-title" ref={hero}>
      <div className="market-hero-copy">
        <h1 id="market-hero-title">Stock the kitchen.<br /><span>Stock the shop.</span></h1>
        <p>Shop dairy, meats, rice and spices. Compare retail and wholesale prices on every item.</p>
        <div className="market-hero-actions">
          <a className="market-button" href="#market-categories">Shop the market</a>
          <a className="market-hero-link" href="#wholesale">How wholesale works</a>
        </div>
      </div>

      <div className="market-hero-showcase">
        <div className="market-orbit" ref={orbit} aria-hidden="true">
          {Array.from({ length: CARD_COUNT }, (_, index) => (
            <div className="market-orbit-card" key={index}>
              <img src={PHOTOS[index % PHOTOS.length]} alt="" width={480} height={480} decoding="async" />
            </div>
          ))}
        </div>

        <div className="market-sample" ref={sample}>
          <img className="market-sample-image" src={featured.image} alt="" width={480} height={480} />
          <div className="market-sample-copy">
            <h2>
              <button type="button" onClick={() => onProductInfo(featured)}>{featured.name}</button>
            </h2>
            <p>{featured.origin} · {featured.unit}</p>
            <dl className="market-sample-prices">
              <div><dt>Retail</dt><dd>{formatINR(featured.rp)}</dd></div>
              <div><dt>Wholesale</dt><dd>{formatINR(featured.wp)}</dd></div>
            </dl>
            <p>Wholesale for subscribers and GST shops</p>
          </div>
        </div>
      </div>
    </section>
  );
}
