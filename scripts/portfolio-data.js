/**
 * ROKI — STRUCTURED PORTFOLIO & EDITORIAL ARCHIVE DATA
 * ---------------------------------------------------------------------------
 * Add new research entries to `RESEARCH_ARCHIVE` and new X threads/posts to
 * `SELECTED_WRITING`. Keep `verifiedFacts` strictly limited to publicly
 * documented protocol facts, and place personal observations in `keyObservations`.
 */

export const RESEARCH_CATEGORIES = [
  { label: 'All', value: 'All' },
  { label: 'Infrastructure', value: 'Blockchain Infrastructure' },
  { label: 'Privacy', value: 'Privacy Technology' },
  { label: 'Post-Quantum', value: 'Post-Quantum Security' },
  { label: 'DeFi', value: 'Decentralized Finance' },
  { label: 'Ecosystems', value: 'Emerging Web3 Ecosystems' },
  { label: 'Tokenomics', value: 'Tokenomics' },
  { label: 'Fundamentals', value: 'Project Fundamentals' }
];

export const RESEARCH_ARCHIVE = [
  {
    id: 'zama',
    project: 'Zama',
    primaryCategory: 'Privacy Technology',
    categories: ['Privacy Technology', 'Blockchain Infrastructure', 'Decentralized Finance'],
    date: '2026',
    summary:
      'Exploring how Fully Homomorphic Encryption (FHE) enables confidential smart contracts directly atop public EVM networks without sacrificing composability.',
    verifiedBrief:
      'fhEVM executes Solidity logic directly over encrypted state across existing L1/L2 chains under a burn-and-mint fee model.',
    analysisBrief:
      'Solves mempool and balance exposure for on-chain finance; long-term scale depends on FHE coprocessor throughput and latency.',
    verifiedFacts: [
      'Enables smart contracts to compute directly on encrypted data via fhEVM using standard Solidity tooling.',
      'Operates as a cross-chain confidentiality layer on top of existing public blockchains rather than an isolated privacy coin.',
      'Uses ZAMA for encrypted computation fees and staking under a burn-and-mint model.'
    ],
    keyObservations: [
      'Programmable confidentiality addresses a core institutional blocker in DeFi, treasury operations, and sealed-bid markets.',
      'Developers can selectively define which state variables remain public versus homomorphically encrypted.',
      'Key metrics to watch include FHE coprocessor latency, fee overhead, and threshold decryption liveness.'
    ],
    thesis:
      'FHE-based confidential execution offers one of the clearest paths toward bringing privacy-sensitive workflows onto public settlement rails.',
    xLink: 'https://x.com/rokixzone'
  },
  {
    id: 'qms',
    project: 'QMS Network',
    primaryCategory: 'Post-Quantum Security',
    categories: ['Post-Quantum Security', 'Blockchain Infrastructure', 'Project Fundamentals'],
    date: '2026',
    summary:
      'Examining genesis-level post-quantum resilience in Layer-1 consensus and finality before fault-tolerant quantum hardware threatens classical elliptic-curve keys.',
    verifiedBrief:
      'EVM-compatible L1 combining signature-free Proof-of-Useful-Work consensus with hybrid ML-DSA-44 lattice + Ed25519 finality.',
    analysisBrief:
      'Genesis hybrid finality avoids disruptive hard-fork migrations, while PoUW credibility hinges on verifiable demand for optimization compute.',
    verifiedFacts: [
      'EVM-compatible Layer-1 built with signature-free Proof-of-Useful-Work (PoUW) block production and hybrid post-quantum finality.',
      'Hybrid finality pairs NIST-standardized lattice signatures (ML-DSA-44) with classical Ed25519 signatures.',
      'Public testnet milestones launched in late 2026 targeting combinatorial optimization workloads.'
    ],
    keyObservations: [
      'Retrofitting larger post-quantum signatures onto legacy chains creates heavy verification overhead; designing for it at genesis is cleaner.',
      'Hybrid classical + lattice signatures provide practical defense-in-depth during PQC standardization.',
      'Verification throughput and real client demand for PoUW compute remain the decisive fundamentals to monitor.'
    ],
    thesis:
      'Post-quantum blockchain security is transitioning from distant theory into active L1 engineering worth early technical scrutiny.',
    xLink: 'https://x.com/rokixzone'
  },
  {
    id: 'orbinum',
    project: 'Orbinum',
    primaryCategory: 'Emerging Web3 Ecosystems',
    categories: ['Privacy Technology', 'Emerging Web3 Ecosystems', 'Blockchain Infrastructure'],
    date: '2026',
    summary:
      'Analyzing Substrate-based EVM privacy networks pairing default shielded UTXO pools with zero-knowledge selective disclosure.',
    verifiedBrief:
      'Substrate L1 with Frontier EVM compatibility (Chain ID 270), ZK shielded UTXO pool, and opt-in compliance disclosure.',
    analysisBrief:
      'Selective disclosure reduces regulatory friction, though UX across the shielded-UTXO and account-based EVM boundary is critical.',
    verifiedFacts: [
      'Privacy-first Layer-1 built on Substrate with EVM compatibility via Frontier (Chain ID 270).',
      'Combines a shielded UTXO pool with zero-knowledge proofs and Poseidon-family cryptography for private transfers.',
      'Supports selective disclosure so users can prove compliance without exposing full wallet histories.'
    ],
    keyObservations: [
      'Unifying UTXO privacy pools with account-based EVM smart contracts is technically complex; developer ergonomics will drive retention.',
      'Selective auditability addresses the compliance bottleneck that constrained first-generation privacy chains.',
      'Client-side ZK proving speed and validator decentralization remain key early-testnet checkpoints.'
    ],
    thesis:
      'Modern Web3 privacy is converging on default user confidentiality paired with cryptographic auditability.',
    xLink: 'https://x.com/rokixzone'
  },
  {
    id: 'mmix',
    project: 'MMIX',
    primaryCategory: 'Project Fundamentals',
    categories: ['Project Fundamentals', 'Emerging Web3 Ecosystems', 'Tokenomics'],
    date: '2026',
    summary:
      'Studying the structural trade-offs of foundation-vetted EVM Layer-1 infrastructure tailored for Real-World Asset (RWA) tokenization.',
    verifiedBrief:
      'Permissioned EVM-compatible L1 where validators, companies, and deployed projects undergo review by the MMIX Foundation.',
    analysisBrief:
      'Trades open censorship resistance for counterparty accountability; long-term value depends on verifiable institutional asset issuance.',
    verifiedFacts: [
      'EVM-compatible Layer-1 network where participating projects and validators are reviewed and appointed by the MMIX Foundation.',
      'Focused on Real-World Asset (RWA) workflows and enterprise operational standards.',
      'Retains Ethereum developer tooling while enforcing curated network admission.'
    ],
    keyObservations: [
      'Curated admission deliberately trades permissionless openness for institutional counterparty standards.',
      'Must compete against permissioned L2 rollups and public chains for secondary liquidity and developer mindshare.',
      'Governance transparency and verifiable RWA onboarding volume will define its fundamental trajectory.'
    ],
    thesis:
      'Curated RWA networks should be evaluated on institutional asset settlement rather than retail DeFi speculation metrics.',
    xLink: 'https://x.com/rokixzone'
  },
  {
    id: 'tokenomics-framework',
    project: 'Token Sink & Emission Dynamics',
    primaryCategory: 'Tokenomics',
    categories: ['Tokenomics', 'Decentralized Finance', 'Project Fundamentals'],
    date: '2026',
    summary:
      'An analytical framework for distinguishing reflexive emission incentives from durable protocol fee capture across emerging Web3 tokens.',
    verifiedBrief:
      'Evaluates circulating float, unlock schedules, validator emissions, and burn-and-mint fee sinks against real network usage.',
    analysisBrief:
      'Narrative drives short-term repricing, but unlock velocity and mandatory protocol fee sinks govern multi-year survival.',
    verifiedFacts: [
      'Token supply trajectories combine initial circulating float, cliff/linear unlock schedules, and ongoing network emissions.',
      'Modern infrastructure protocols increasingly tie token sinks to mandatory compute, settlement, or staking collateral.'
    ],
    keyObservations: [
      'Low-float, high-FDV structures create persistent dilution unless organic fee demand outpaces scheduled unlocks.',
      'Points and incentivized testnets bootstrap early activity, but post-launch retention requires non-speculative utility.',
      'Comparing net fee burn/revenue against emission cost provides a clear filter for long-term sustainability.'
    ],
    thesis:
      'Sustainable token design requires mandatory economic utility rather than optional governance rights.',
    xLink: 'https://x.com/rokixzone'
  }
];

export const SELECTED_WRITING = [
  {
    id: 'w-1',
    title: 'Programmable Confidentiality (FHE) vs. Legacy Privacy Coins',
    category: 'Privacy Technology',
    date: '2026',
    description:
      'Why encrypted state execution on public EVM chains changes the architecture of confidential DeFi.',
    url: 'https://x.com/rokixzone'
  },
  {
    id: 'w-2',
    title: 'Post-Quantum Readiness in Layer-1 Consensus & Finality',
    category: 'Post-Quantum Security',
    date: '2026',
    description:
      'How lattice-based hybrid finality mitigates long-term elliptic-curve exposure without disruptive migrations.',
    url: 'https://x.com/rokixzone'
  },
  {
    id: 'w-3',
    title: 'Glass Wallets vs. Selective Disclosure in Substrate Privacy Chains',
    category: 'Emerging Web3 Ecosystems',
    date: '2026',
    description:
      'Evaluating zero-knowledge shielded pools that protect user balances while supporting compliance proofs.',
    url: 'https://x.com/rokixzone'
  },
  {
    id: 'w-4',
    title: 'Curated vs. Permissionless Rails for Real-World Assets (RWA)',
    category: 'Project Fundamentals',
    date: '2026',
    description:
      'Where foundation-vetted networks like MMIX fit relative to open Layer-2 rollups.',
    url: 'https://x.com/rokixzone'
  },
  {
    id: 'w-5',
    title: 'Evaluating Tokenomics: Float, Unlock Velocity & Real Fee Sinks',
    category: 'Tokenomics',
    date: '2026',
    description:
      'A concise framework for separating short-term incentive farming from durable protocol value capture.',
    url: 'https://x.com/rokixzone'
  }
];
