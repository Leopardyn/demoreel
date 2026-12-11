// Structured portfolio data for Leo.Lyra (Leonardo Lira)
// Static-first architecture: zero build step required for GitHub Pages.
// To add a new video, append an entry to window.PORTFOLIO_DATA.projects.

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Leonardo Lira',
    brand: 'Leo.Lyra',
    role: 'Senior Video Editor & Creative Technologist',
    email: 'leonardo_lira@id.uff.br',
    location: 'Niterói, Rio de Janeiro, Brazil',
    timezone: 'America/Sao_Paulo',
    utcLabel: 'UTC-3 · Synced with US East & EU',
    showreelId: 'hXjXUwRm4xw',
    socials: {
      linkedin: 'https://www.linkedin.com/in/leo-lira/',
      instagram: 'https://www.instagram.com/leopardyn/',
      x: 'https://x.com/leonardylira'
    }
  },

  categories: [
    { id: 'all', label: 'All Cuts' },
    { id: 'documentary', label: 'Documentary', previewId: 'hXjXUwRm4xw', customPreview: 'images/og-cover.jpg' },
    { id: 'ai', label: 'AI', previewId: 'tLcXGddLyVA' },
    { id: 'marketing', label: 'Paid Social & Ads', previewId: '1mKxiSJtHhI' },
    { id: 'scitech', label: 'Science & Tech', previewId: 'p4BT_vaoINE' },
    { id: 'gameplay', label: 'Gameplay', previewId: 'IsxOoKV0YHo' },
    { id: 'music', label: 'Music & Motion', previewId: 'jUoSd_fJjgg' },
    { id: 'ugc', label: 'UGC', previewId: 'qmRXAgpmxKs' }
  ],

  projects: [
    {
      id: 'doc-showreel',
      ytId: 'hXjXUwRm4xw',
      customThumb: 'images/og-cover.jpg',
      url: 'https://youtu.be/hXjXUwRm4xw',
      title: 'Documentary Demo Reel',
      subtitle: 'Flagship Showreel · Dramatic Pacing & Sound Design',
      categories: ['documentary'],
      categoryLabel: 'Documentary',
      aspect: '16:9',
      featured: true,
      lineageFrom: 'Raw Archive',
      lineageTo: 'Cinematic Tension',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
      summary: 'High-contrast documentary montage engineered around rhythmic escalation, visceral sound design, and tight narrative pivots.',
      alt: 'Documentary demo reel thumbnail'
    },
    {
      id: 'mcp-6min-ad',
      ytId: 'tLcXGddLyVA',
      url: 'https://youtube.com/shorts/tLcXGddLyVA',
      title: 'AI-Engineered Performance Ad',
      subtitle: 'Raw Content + Brief → Conversion Ad in 6 Min',
      categories: ['marketing', 'ai'],
      categoryLabel: 'Paid Social & AI',
      aspect: '9:16',
      lineageFrom: 'Raw Brief + Assets',
      lineageTo: '6-Min Winning Ad',
      tools: ['MCP Workflow', 'Programmatic Motion', 'Paid Social'],
      summary: 'Direct-response 9:16 social ad built from raw product photography, UGC social proof, and a creative brief, orchestrated with custom AI and programmatic motion pipelines in 6 minutes.',
      alt: 'Direct-response 9:16 paid social ad built from raw content and briefing with AI workflow'
    },
    {
      id: 'ad-sophistication',
      ytId: '1mKxiSJtHhI',
      url: 'https://youtube.com/shorts/1mKxiSJtHhI',
      title: 'Luxury Beauty Campaign',
      subtitle: 'Paid Social Ad · High-End Prestige & Elegance',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'Exclusive Beauty',
      lineageTo: 'Refined Elegance',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'Color Grading'],
      summary: 'Chic, refined vertical commercial crafted for an exclusive top-tier beauty campaign tailored to an elite clientele.',
      alt: 'Luxury high-end beauty campaign paid social ad thumbnail'
    },
    {
      id: 'scitech-explainer',
      ytId: 'p4BT_vaoINE',
      url: 'https://youtube.com/watch?v=p4BT_vaoINE',
      title: 'Science & Tech Explainer',
      subtitle: 'Technical Storytelling · Clear Visual Narrative',
      categories: ['scitech'],
      categoryLabel: 'Science & Tech',
      aspect: '16:9',
      lineageFrom: 'Complex Topic',
      lineageTo: 'Visual Clarity',
      tools: ['Premiere Pro', 'After Effects', 'Motion Graphics'],
      summary: 'Translating complex scientific and technical concepts into clear, structured visual metaphors built for lasting comprehension.',
      alt: 'Science and technology video explainer thumbnail'
    },
    {
      id: 'ai-short',
      ytId: 'SLZeExif9Dc',
      url: 'https://youtube.com/shorts/SLZeExif9Dc',
      title: 'AI-Directed Visual Concept',
      subtitle: 'Short-Form · 100% AI Footage, Traditional Edit',
      categories: ['ai'],
      categoryLabel: 'AI',
      aspect: '9:16',
      lineageFrom: '100% AI Takes',
      lineageTo: 'Traditional Cut',
      tools: ['AI Video', 'Premiere Pro', 'Sound Design'],
      summary: 'Every single shot generated with AI and assembled through traditional timeline editing, classic pacing, and custom sound design.',
      alt: 'Short-form video made entirely with AI shots and traditional editing'
    },
    {
      id: 'doc-feature-1',
      ytId: 'Prpz-odCCyE',
      url: 'https://youtu.be/Prpz-odCCyE',
      title: 'Channel Debut Web Documentary',
      subtitle: 'Debut Webdoc · 140K+ Organic Views ($0 Ad Spend)',
      categories: ['documentary'],
      categoryLabel: 'Documentary',
      aspect: '16:9',
      lineageFrom: 'Channel Debut',
      lineageTo: '140K Organic Views',
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
      summary: 'First web documentary released on the channel, reaching over 140,000 views organically without a single cent spent on paid traffic.',
      alt: 'Channel debut full-length web documentary thumbnail'
    },
    {
      id: 'motion-ad-1',
      ytId: 'RUXY_3CV4_c',
      url: 'https://youtube.com/shorts/RUXY_3CV4_c',
      title: 'Kinetic Motion Ad I',
      subtitle: 'Paid Social · Typography & Motion Graphics',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'Static Copy',
      lineageTo: 'Kinetic Conversion',
      tools: ['After Effects', 'Premiere Pro', 'Photoshop'],
      summary: 'Fast-twitch motion design and assertive kinetic typography built to hold mobile viewers from frame one to CTA.',
      alt: 'Paid social ad with kinetic motion design I thumbnail'
    },
    {
      id: 'gameplay-montage',
      ytId: 'IsxOoKV0YHo',
      url: 'https://youtu.be/IsxOoKV0YHo',
      title: 'Frenetic Gameplay Montage',
      subtitle: 'High-BPM Montage · Beat-Synced Cuts & SFX',
      categories: ['gameplay'],
      categoryLabel: 'Gameplay',
      aspect: '16:9',
      lineageFrom: 'Raw Multi-Hour VOD',
      lineageTo: 'Adrenaline Cut',
      tools: ['Premiere Pro', 'After Effects', 'Sound Design'],
      summary: 'Relentless frame-accurate cuts, speed ramps, and layered impact SFX engineered for maximum viewer adrenaline.',
      alt: 'Fast-paced gameplay highlight reel thumbnail'
    },
    {
      id: 'ai-ugc-hybrid',
      ytId: 'qmRXAgpmxKs',
      url: 'https://youtube.com/shorts/qmRXAgpmxKs',
      title: '100% AI UGC-Style Ad',
      subtitle: 'Short-Form · Fully Synthetic UGC Creative',
      categories: ['ai', 'ugc'],
      categoryLabel: 'AI & UGC',
      aspect: '9:16',
      lineageFrom: '100% AI Generation',
      lineageTo: 'UGC-Style Ad',
      tools: ['AI Video', 'Premiere Pro', 'After Effects'],
      summary: 'Fully synthetic short-form creative built in a native UGC format: zero real footage, 100% AI-generated visuals and creator style.',
      alt: 'Fully AI-generated UGC-style short-form video thumbnail'
    },
    {
      id: 'doc-feature-2',
      ytId: 'FNoXfL6XO0E',
      url: 'https://youtu.be/FNoXfL6XO0E',
      title: 'Documentary Feature: Part II',
      subtitle: 'Full-Length Documentary · Art Direction & Rhythm',
      categories: ['documentary'],
      categoryLabel: 'Documentary',
      aspect: '16:9',
      lineageFrom: 'Archival Stems',
      lineageTo: 'Dramatic Feature',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'Photoshop'],
      summary: 'Multi-layered archival storytelling driven by custom visual treatments, chapter tension, and atmospheric grading.',
      alt: 'Full-length documentary feature II thumbnail'
    },
    {
      id: 'ad-genz-1',
      ytId: 'LiyJ20jHyTE',
      url: 'https://youtube.com/shorts/LiyJ20jHyTE',
      title: 'Gen Z Performance Cut I',
      subtitle: 'Paid Social · Hyper-Paced Hook Architecture',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'Instant Hook',
      lineageTo: 'Gen Z Retention',
      tools: ['Premiere Pro', 'After Effects'],
      summary: 'Native-feeling, zero-dead-air edit tailored for Gen Z attention rhythms and high watch-through performance.',
      alt: 'Gen Z paid social ad first edit thumbnail'
    },
    {
      id: 'music-motion',
      ytId: 'jUoSd_fJjgg',
      url: 'https://youtube.com/shorts/jUoSd_fJjgg',
      title: 'Music Video: Motion Cut',
      subtitle: 'Short-Form · Audio-Reactive Motion Graphics',
      categories: ['music'],
      categoryLabel: 'Music & Motion',
      aspect: '9:16',
      lineageFrom: 'Audio Track',
      lineageTo: 'Visual Percussion',
      tools: ['After Effects', 'Premiere Pro', 'Color Grading'],
      summary: 'Every transient drives a visual hit, combining graphic masks, rhythmic typography, and stylized compositing.',
      alt: 'Music video short with motion graphics thumbnail'
    },
    {
      id: 'doc-feature-3',
      ytId: 'ndMjfBrrE9M',
      url: 'https://youtu.be/ndMjfBrrE9M',
      title: 'Documentary Feature: Part III',
      subtitle: 'Full-Length Documentary · Narrative & Soundscape',
      categories: ['documentary'],
      categoryLabel: 'Documentary',
      aspect: '16:9',
      lineageFrom: 'Script & Interviews',
      lineageTo: 'Cinematic Essay',
      tools: ['Premiere Pro', 'DaVinci Resolve', 'Sound Design'],
      summary: 'Sustained dramatic tension across a feature runtime through deliberate J/L cuts, musical dynamics, and visual contrast.',
      alt: 'Full-length documentary feature III thumbnail'
    },
    {
      id: 'ad-genz-2',
      ytId: 'uza8jN7gAoM',
      url: 'https://youtube.com/shorts/uza8jN7gAoM',
      title: 'Gen Z Performance Cut II',
      subtitle: 'Paid Social · Creative Iteration & Pacing',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'A/B Creative Angle',
      lineageTo: 'High-Velocity Ad',
      tools: ['Premiere Pro', 'After Effects'],
      summary: 'Second variation in a high-tempo social campaign testing aggressive cut density and kinetic callouts.',
      alt: 'Gen Z paid social ad second edit thumbnail'
    },
    {
      id: 'ad-military-prep',
      ytId: 'RnOGdIVGkws',
      url: 'https://youtube.com/shorts/RnOGdIVGkws',
      title: 'High-Urgency Prep Campaign',
      subtitle: 'Paid Social · Direct-Response Storytelling',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'Direct Response Script',
      lineageTo: 'High-Stakes Action',
      tools: ['Premiere Pro', 'Sound Design', 'Color Grading'],
      summary: 'Punchy, disciplined cut with dramatic audio risers and bold framing designed for educational conversion.',
      alt: 'Military prep campaign paid social ad thumbnail'
    },
    {
      id: 'motion-ad-2',
      ytId: 'mpIFdNKdy6M',
      url: 'https://youtube.com/shorts/mpIFdNKdy6M',
      title: 'Kinetic Motion Ad II',
      subtitle: 'Paid Social · Brand System in Motion',
      categories: ['marketing'],
      categoryLabel: 'Paid Social & Ads',
      aspect: '9:16',
      lineageFrom: 'UI & Brand Kit',
      lineageTo: 'Fluid Motion Ad',
      tools: ['After Effects', 'Premiere Pro'],
      summary: 'Crisp vector motion and snapped easing curves translating product value in under 60 seconds.',
      alt: 'Paid social ad with kinetic motion design II thumbnail'
    },
    {
      id: 'doc-feature-4',
      ytId: 'zbANkXpy7vM',
      url: 'https://youtu.be/zbANkXpy7vM',
      title: 'Documentary Feature: Part IV',
      subtitle: 'Full-Length Documentary · End-to-End Post',
      categories: ['documentary'],
      categoryLabel: 'Documentary',
      aspect: '16:9',
      lineageFrom: 'Complex Subject',
      lineageTo: 'Global-Ready Cut',
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
      summary: 'Complete post-production ownership, from decupage and narrative architecture to final color and audio mix.',
      alt: 'Full-length documentary feature IV thumbnail'
    }
  ],

  mcpLab: [
    {
      step: 'EXP // 01',
      from: 'Multi-Hour Raw',
      to: 'Semantic Story Map',
      title: 'MCP-Driven Decupage & Narrative Mining',
      description: 'Model Context Protocol agents connect transcripts, research docs, and footage logs to surface high-tension soundbites, thematic links, and structural hooks in minutes.',
      tag: 'MCP + LLM Agents'
    },
    {
      step: 'EXP // 02',
      from: 'Python + Code',
      to: 'Zero-Friction Prep',
      title: 'Automated Pipeline & Multi-Aspect Routing',
      description: 'Custom Python utilities and MCP toolchains eliminate repetitive media wrangling, caption timing, and 16:9 to 9:16 versioning so budget goes straight into creative impact.',
      tag: 'Python · Automation'
    },
    {
      step: 'EXP // 03',
      from: 'Raw Assets + Brief',
      to: 'Rapid Motion Ads',
      title: 'Programmatic Motion & Creative Velocity',
      description: 'Turning static product shots, UGC, and brand briefs into polished, conversion-ready motion creatives in minutes, ideal for rapid paid-social hook testing.',
      tag: 'Motion · Conversion'
    },
    {
      step: 'EXP // 04',
      from: '8+ Yrs Craft',
      to: 'Visceral Final Cut',
      title: 'Human Obsession Over Generic "AI Slop"',
      description: 'AI accelerates the lab; human instinct commands the timeline. Former Editor-in-Chief delivering aggressive J/L cuts, custom sound design, and dramatic DaVinci grading.',
      tag: 'Premiere · AE · DaVinci'
    }
  ],

  earlyWork: [
    {
      thumb: 'images/thumbs/early-work-90s.jpg',
      full: 'images/early-work-90s.jpg',
      caption: '90s Retro Web: editorial headline design and pixel-cursor collage over scientific ocean warming papers (2019)',
      alt: '90s retro poster with bold headline Temperaturas Batem Recorde no Oceano over stacked scientific paper windows',
      tall: false
    },
    {
      thumb: 'images/thumbs/early-work-retrowave-collage.jpg',
      full: 'images/early-work-retrowave-collage.jpg',
      caption: 'Retrowave Surrealism: composite artwork for an ocean warming science feature',
      alt: 'Surrealist retrowave collage of a sea turtle wearing a rose collar with sunset gradient background',
      tall: false
    },
    {
      thumb: 'images/thumbs/early-work-modern.jpg',
      full: 'images/early-work-modern.jpg',
      caption: 'Modern Editorial Frame: close-up wildlife photography and bold typographic framing on ocean temperatures',
      alt: 'Close-up dolphin poster with purple frame and bold headline Recorde das Temperaturas dos Oceanos',
      tall: false
    },
    {
      thumb: 'images/thumbs/early-work-pop-art.jpg',
      full: 'images/early-work-pop-art.jpg',
      caption: 'Pop Art Halftone: comic-book texture treatment for climate science communication',
      alt: 'Pop-art comic-style illustration with halftone texture depicting a global warming headline and sea turtle',
      tall: false
    },
    {
      thumb: 'images/thumbs/early-work-ynae.jpg',
      full: 'images/early-work-ynae.jpg',
      caption: 'Ynae: cyberpunk portrait compositing, mechanical panel detailing, and Japanese typography',
      alt: 'Cyberpunk-style portrait collage with rainbow eye makeup, mechanical face panels and Japanese typography',
      tall: true
    }
  ]
};
