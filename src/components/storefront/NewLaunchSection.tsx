import Link from 'next/link';

export default function NewLaunchSection() {
  return (
    <section id="new-launch" className="section-container">
        <div className="section-header">
            <h2>The New Launch</h2>
            <p>Our latest curation of seasonal slow-fashion drops</p>
        </div>
        
        <div className="new-launch-grid">
            <div className="launch-hero-img">
                <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80" alt="The Noor Summer Edit Premium Chikankari Concept" />
            </div>
            <div className="launch-details">
                <span className="launch-tag">The Noor Summer Edit</span>
                <h3>Ethereal Pastels & Shadow Needlework</h3>
                <p>Imbued with delicate 'Bakhiya' (shadow work) and 'Phanda' stitches, this capsule collection utilizes ultra-breathable premium Mulmul cottons and soft organzas tailored for celebratory elegance.</p>
                <Link href="#catalog" className="btn-dark">Shop The Drop</Link>
            </div>
        </div>
    </section>
  );
}
