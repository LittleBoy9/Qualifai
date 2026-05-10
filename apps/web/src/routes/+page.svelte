<svelte:head>
  <title>Northstar Dental Studio</title>
  <meta
    name="description"
    content="Demo website for Qualifai showing a dental clinic homepage with a live lead qualification assistant."
  />
</svelte:head>

<script lang="ts">
  import DemoChat from '$lib/components/DemoChat.svelte';

  const treatmentCards = [
    {
      name: 'Dental Implants',
      copy: 'Single-tooth and full-arch consults with 3D imaging and long-term treatment planning.'
    },
    {
      name: 'Invisalign',
      copy: 'Clear aligner treatment for adults who want a simpler path to a straighter smile.'
    },
    {
      name: 'Cosmetic Veneers',
      copy: 'Smile design with digital mockups, shade planning, and a concierge treatment experience.'
    }
  ];

  const reasons = [
    'After-hours questions get answered immediately.',
    'High-intent treatment leads get routed to the right consult.',
    'Staff receives a summary before they ever call the patient back.'
  ];

  const testimonials = [
    {
      quote:
        'I had implant questions late at night and still got clear answers. I booked my consult in under five minutes.',
      author: 'Maya R.',
      detail: 'Implant patient'
    },
    {
      quote:
        'The process felt personal, not robotic. It asked the exact questions I would expect from a coordinator.',
      author: 'Daniel T.',
      detail: 'Invisalign lead'
    }
  ];
</script>

<div class="site-shell">
  <header class="topbar">
    <div class="brand-lockup">
      <span class="brand-mark">N</span>
      <div>
        <p class="brand-name">Northstar Dental Studio</p>
        <p class="brand-subline">Implants, Invisalign, cosmetic dentistry</p>
      </div>
    </div>

    <nav class="main-nav" aria-label="Primary">
      <a href="#treatments">Treatments</a>
      <a href="#why-us">Why us</a>
      <a href="#stories">Stories</a>
    </nav>

    <a class="nav-cta" href="#consult">Book consult</a>
  </header>

  <main>
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Modern restorative and cosmetic care</p>
        <h1>Serious dental treatment needs a faster first response.</h1>
        <p class="lede">
          This demo site shows how Qualifai can sit on a clinic website, answer
          high-intent questions, and turn late-night visitors into qualified
          consults.
        </p>

        <div class="hero-actions">
          <a class="button primary" href="#consult">Request a consult</a>
          <a class="button secondary" href="#why-us">See how the demo works</a>
        </div>

        <div class="trust-row">
          <div>
            <strong>4.9/5</strong>
            <span>patient satisfaction</span>
          </div>
          <div>
            <strong>2,400+</strong>
            <span>implant consults delivered</span>
          </div>
          <div>
            <strong>7 days</strong>
            <span>average callback window reduced to minutes</span>
          </div>
        </div>
      </div>

      <aside class="hero-panel">
        <div class="panel-topline">
          <span>Demo consult desk</span>
          <span>Open now</span>
        </div>

        <h2>What visitors ask most</h2>

        <ul class="question-list">
          <li>Am I a candidate for implants?</li>
          <li>Does Invisalign work for adults?</li>
          <li>Can I use insurance or monthly financing?</li>
          <li>How quickly can I get a consult?</li>
        </ul>

        <div class="signal-card">
          <p class="signal-label">Qualifai outcome</p>
          <p class="signal-text">
            Capture treatment interest, urgency, timing, and contact details
            before the front desk gets involved.
          </p>
        </div>
      </aside>
    </section>

    <section class="feature-band">
      <article class="feature-card feature-card-accent">
        <p class="feature-kicker">What this demo proves</p>
        <h2>Qualifai is not a chatbot demo. It is an inbound qualification workflow.</h2>
      </article>

      <article class="feature-card">
        <p class="feature-kicker">Visitor journey</p>
        <p>Ask about treatment, urgency, insurance, timeline, then push the right next step.</p>
      </article>

      <article class="feature-card">
        <p class="feature-kicker">Clinic handoff</p>
        <p>Give staff a structured lead summary instead of an anonymous missed form submission.</p>
      </article>
    </section>

    <section class="section-grid" id="treatments">
      <div class="section-header">
        <p class="eyebrow">Top consult drivers</p>
        <h2>Treatments that create high-intent website inquiries.</h2>
      </div>

      <div class="cards-three">
        {#each treatmentCards as card}
          <article class="content-card">
            <h3>{card.name}</h3>
            <p>{card.copy}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="section-grid alt-surface" id="why-us">
      <div class="section-header">
        <p class="eyebrow">Why the workflow matters</p>
        <h2>Most clinic websites collect intent too late.</h2>
      </div>

      <div class="reason-stack">
        {#each reasons as reason, index}
          <article class="reason-card">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{reason}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="section-grid testimonials" id="stories">
      <div class="section-header">
        <p class="eyebrow">Patient stories</p>
        <h2>Make the first interaction feel clear, calm, and useful.</h2>
      </div>

      <div class="cards-two">
        {#each testimonials as testimonial}
          <article class="quote-card">
            <p class="quote-mark">“</p>
            <p class="quote-copy">{testimonial.quote}</p>
            <p class="quote-author">{testimonial.author}</p>
            <p class="quote-detail">{testimonial.detail}</p>
          </article>
        {/each}
      </div>
    </section>

    <section class="consult-banner" id="consult">
      <div>
        <p class="eyebrow">For the demo</p>
        <h2>Open the chat in the corner and walk through a qualification flow.</h2>
      </div>
      <p>
        The assistant will ask about treatment interest, urgency, insurance,
        timing, and contact details, then recommend the best next step.
      </p>
    </section>
  </main>

  <DemoChat />
</div>
