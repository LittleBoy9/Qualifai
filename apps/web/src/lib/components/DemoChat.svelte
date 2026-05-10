<script lang="ts">
  import { tick } from 'svelte';

  type Step = 'welcome' | 'treatment' | 'urgency' | 'insurance' | 'timeline' | 'name' | 'contact' | 'done';
  type Message = {
    id: number;
    role: 'assistant' | 'user';
    text: string;
  };

  type LeadData = {
    treatment?: string;
    urgency?: string;
    insurance?: string;
    timeline?: string;
    name?: string;
    contact?: string;
  };

  const questions = {
    welcome:
      "Hi, I’m the Northstar consult assistant. I can help you check treatment fit and reserve the right consult. What brings you in today?",
    urgency: 'How urgent does this feel right now?',
    insurance: 'Do you want to use insurance, financing, or self-pay?',
    timeline: 'When are you hoping to start treatment?',
    name: 'Who should I put this consult under?',
    contact: 'What is the best phone or email for scheduling?'
  } as const;

  const treatmentOptions = ['Dental implants', 'Invisalign', 'Cosmetic veneers', 'General consultation'];
  const urgencyOptions = ['As soon as possible', 'Within 2 weeks', 'Just researching'];
  const insuranceOptions = ['Insurance first', 'Financing options', 'Self-pay'];
  const timelineOptions = ['This week', 'This month', 'Next 2 to 3 months'];

  let open = false;
  let step: Step = 'welcome';
  let input = '';
  let lead: LeadData = {};
  let nextId = 3;
  let chatBody: HTMLDivElement | null = null;
  let messages: Message[] = [
    {
      id: 1,
      role: 'assistant',
      text: 'Northstar Dental Studio is online.'
    },
    {
      id: 2,
      role: 'assistant',
      text: questions.welcome
    }
  ];

  async function scrollToBottom() {
    await tick();

    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }

  function addAssistant(text: string) {
    messages = [...messages, { id: nextId++, role: 'assistant', text }];
    void scrollToBottom();
  }

  function addUser(text: string) {
    messages = [...messages, { id: nextId++, role: 'user', text }];
    void scrollToBottom();
  }

  function chooseOption(value: string) {
    addUser(value);

    if (step === 'welcome') {
      lead = { ...lead, treatment: value };
      step = 'urgency';
      addAssistant(questions.urgency);
      return;
    }

    if (step === 'urgency') {
      lead = { ...lead, urgency: value };
      step = 'insurance';
      addAssistant(questions.insurance);
      return;
    }

    if (step === 'insurance') {
      lead = { ...lead, insurance: value };
      step = 'timeline';
      addAssistant(questions.timeline);
      return;
    }

    if (step === 'timeline') {
      lead = { ...lead, timeline: value };
      step = 'name';
      addAssistant(questions.name);
    }
  }

  function submitInput() {
    const value = input.trim();
    if (!value) return;

    addUser(value);

    if (step === 'name') {
      lead = { ...lead, name: value };
      input = '';
      step = 'contact';
      addAssistant(questions.contact);
      return;
    }

    if (step === 'contact') {
      lead = { ...lead, contact: value };
      input = '';
      step = 'done';
      addAssistant(buildSummary());
    }
  }

  function buildSummary() {
    return `Perfect. I’ve marked this as a ${lead.treatment} lead with ${lead.urgency?.toLowerCase()} timing. Recommend: a 45-minute consult request for ${lead.name}. Contact on file: ${lead.contact}.`;
  }

  function restart() {
    step = 'welcome';
    input = '';
    lead = {};
    nextId = 3;
    messages = [
      { id: 1, role: 'assistant', text: 'Northstar Dental Studio is online.' },
      { id: 2, role: 'assistant', text: questions.welcome }
    ];
  }

  function currentOptions() {
    return step === 'welcome'
      ? treatmentOptions
      : step === 'urgency'
        ? urgencyOptions
        : step === 'insurance'
          ? insuranceOptions
          : step === 'timeline'
            ? timelineOptions
            : [];
  }
</script>

<div class="chat-shell">
  {#if open}
    <section class="chat-panel" aria-label="Qualifai demo chat">
      <header class="chat-header">
        <div>
          <p>Qualifai Demo</p>
          <strong>Northstar consult desk</strong>
        </div>
        <button aria-label="Close chat" class="icon-button" onclick={() => (open = false)}>
          x
        </button>
      </header>

      <div bind:this={chatBody} class="chat-body">
        {#each messages as message}
          <div class:assistant={message.role === 'assistant'} class:user={message.role === 'user'} class="bubble-row">
            <div class="bubble">{message.text}</div>
          </div>
        {/each}
      </div>

      <footer class="chat-footer">
        {#if currentOptions().length > 0}
          <div class="option-grid">
            {#each currentOptions() as option}
              <button class="option-chip" onclick={() => chooseOption(option)}>
                {option}
              </button>
            {/each}
          </div>
        {/if}

        {#if step === 'name' || step === 'contact'}
          <div class="input-row">
            <input
              bind:value={input}
              aria-label={step === 'name' ? 'Patient name' : 'Patient contact'}
              placeholder={step === 'name' ? 'Enter full name' : 'Enter phone or email'}
              onkeydown={(event) => event.key === 'Enter' && submitInput()}
            />
            <button class="submit-button" onclick={submitInput}>Send</button>
          </div>
        {/if}

        {#if step === 'done'}
          <div class="done-actions">
            <button class="submit-button">Reserve Friday 11:30 am</button>
            <button class="ghost-button" onclick={restart}>Restart demo</button>
          </div>
        {/if}
      </footer>
    </section>
  {/if}

  <button
    aria-label={open ? 'Hide demo chat' : 'Open demo chat'}
    class="launcher"
    onclick={() => (open = !open)}
  >
    {open ? 'Close demo' : 'Open consult chat'}
  </button>
</div>

<style>
  .chat-shell {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 40;
    font-family:
      Inter,
      ui-sans-serif,
      system-ui,
      sans-serif;
  }

  .chat-panel {
    width: min(380px, calc(100vw - 24px));
    margin-left: auto;
    margin-bottom: 12px;
    border: 1px solid rgba(51, 28, 17, 0.12);
    border-radius: 24px;
    overflow: hidden;
    background: rgba(255, 252, 247, 0.98);
    box-shadow: 0 28px 90px rgba(40, 22, 14, 0.18);
    backdrop-filter: blur(14px);
  }

  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 18px;
    background: linear-gradient(135deg, #b8572f, #7e2e1c);
    color: white;
  }

  .chat-header p,
  .chat-header strong {
    margin: 0;
  }

  .chat-header p {
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.82;
  }

  .icon-button,
  .launcher,
  .option-chip,
  .submit-button,
  .ghost-button {
    border: 0;
    cursor: pointer;
    font: inherit;
  }

  .icon-button {
    background: transparent;
    color: white;
  }

  .chat-body {
    display: grid;
    gap: 10px;
    max-height: 360px;
    padding: 18px;
    overflow: auto;
    background:
      radial-gradient(circle at top right, rgba(230, 158, 109, 0.12), transparent 35%),
      #fffdf9;
  }

  .bubble-row {
    display: flex;
  }

  .bubble-row.user {
    justify-content: flex-end;
  }

  .bubble {
    max-width: 82%;
    padding: 12px 14px;
    border-radius: 18px;
    line-height: 1.5;
    font-size: 0.95rem;
  }

  .bubble-row.assistant .bubble {
    background: #f3ede4;
    color: #2f2018;
  }

  .bubble-row.user .bubble {
    background: #1f1510;
    color: white;
  }

  .chat-footer {
    display: grid;
    gap: 12px;
    padding: 14px;
    border-top: 1px solid rgba(51, 28, 17, 0.08);
    background: rgba(255, 250, 244, 0.95);
  }

  .option-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .option-chip {
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    background: #efe6da;
    color: #372319;
  }

  .input-row {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
  }

  input {
    min-height: 44px;
    padding: 0 14px;
    border: 1px solid rgba(51, 28, 17, 0.12);
    border-radius: 14px;
    background: white;
    color: #1d130d;
    font: inherit;
  }

  .submit-button {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 14px;
    background: #b8572f;
    color: white;
  }

  .ghost-button {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 14px;
    background: transparent;
    color: #7e2e1c;
  }

  .done-actions {
    display: grid;
    gap: 8px;
  }

  .launcher {
    min-height: 56px;
    padding: 0 20px;
    border-radius: 999px;
    background: #1d130d;
    color: white;
    box-shadow: 0 16px 50px rgba(29, 19, 13, 0.24);
  }

  @media (max-width: 640px) {
    .chat-shell {
      right: 12px;
      left: 12px;
      bottom: 12px;
    }

    .chat-panel {
      width: 100%;
    }

    .launcher {
      width: 100%;
    }
  }
</style>
