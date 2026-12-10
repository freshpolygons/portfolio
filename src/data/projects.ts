export type Project = {
  slug: string
  title: string
  pageHeading: string
  seoTitle: string
  seoDescription: string
  classification: string
  description: string
  cardDescription?: string
  technologies: string[]
  image: string
  cardImage?: string
  cardImageAlt?: string
  imageAlt: string
  imageCaption?: string
  accent: string
  featured?: boolean
  featuredOrder?: number
  umbrella?: boolean
  parentId?: string
  overview?: string | string[]
  role?: string[]
  highlights?: string[]
  gallery?: { src: string; alt: string; caption?: string }[]
  youtubeIds?: string[]
  primaryLink?: { label: string; url: string }
  externalLinks?: { label: string; url: string; icon?: string }[]
  relatedIds?: string[]
}

// Keep factual copy and media here. Empty fields render labeled placeholders on detail pages.
// Add a parentId to associate a child with either umbrella project.
export const projects: Project[] = [
  {
    slug: 'gamecore',
    title: 'GameCore',
    pageHeading: 'GameCore: Modular Unity Gameplay Framework',
    seoTitle: 'GameCore Unity Gameplay Framework | Bill Hayes',
    seoDescription: 'A modular Unity and C# gameplay framework for reusable AI, combat, stats, inventory, action, locomotion, and presentation systems.',
    classification: 'Framework',
    description: 'A modular Unity and C# framework for reusable, interconnected gameplay systems.',
    technologies: ['Unity', 'C#', 'Framework'],
    image: 'media/gamecore/gamecore_hero.png',
    cardImage: 'media/gamecore/gamecore_thumb.png',
    cardImageAlt: 'GameCore modular gameplay framework and its combat, inventory, AI, quest, faction, dialogue, stats, and traversal systems',
    imageAlt: 'GameCore modular gameplay framework showing connected combat, inventory, AI, quest, faction, dialogue, stats, and traversal systems',
    imageCaption: 'GameCore modular gameplay framework',
    accent: 'teal',
    parentId: 'orc-powered-games',
    overview: 'GameCore is a reusable gameplay foundation built around actors, capability domains, and swappable implementations. It gives players, enemies, allies, and NPCs a consistent structure while keeping Unity gameplay systems loosely coupled through contracts and events.',
    role: [
      'Designed the actor-domain-implementation architecture and domain registry.',
      'Connected AI, combat, stats, inventory, actions, locomotion, and presentation through clear contracts and events.',
      'Built the framework in Unity and C# for reuse across multiple gameplay roles.',
    ],
    highlights: [
      'Actor-first composition for players, enemies, allies, and NPCs.',
      'Event-driven communication between independent gameplay domains.',
      'Swappable implementations and extensible registries for new capabilities.',
    ],
    gallery: [
      {
        src: 'media/gamecore/gamecore_architecture.png',
        alt: 'GameCore architecture diagram',
        caption: 'GameCore architecture overview',
      },
      {
        src: 'media/gamecore/gamecore_showcase.png',
        alt: 'GameCore framework showcase',
        caption: 'GameCore framework showcase',
      },
    ],
  },
  {
    slug: 'glp-learning-studio',
    title: 'GLP Learning Studio',
    pageHeading: 'GLP Learning Studio: Learning Management Platform',
    seoTitle: 'GLP Learning Studio Learning Management Platform | Bill Hayes',
    seoDescription: 'A functional learning management prototype with educator and student workspaces, activity collections, assessments, and progress reporting.',
    classification: 'Web Application',
    description: 'A functional learning management prototype for managing classrooms, delivering activities, and tracking student progress.',
    cardDescription: 'Learning management systems',
    technologies: ['Web Application', 'Learning Management', 'Education Technology'],
    image: 'media/learning-studio/glp_hero.png',
    cardImage: 'media/learning-studio/glp_card.png',
    cardImageAlt: 'GLP Learning Studio promotional artwork featuring the activity library and student workspace',
    imageAlt: 'GLP Learning Studio learning management platform across teacher and student workspaces',
    imageCaption: 'GLP Learning Studio',
    accent: 'purple',
    featured: true,
    featuredOrder: 1,
    overview: [
      'GLP Learning Studio is a custom web-based learning management system (LMS) that brings classroom administration, interactive learning, and assessment into one platform. Its modular activity library provides a foundation for adding subjects and developing new interactive and gamified learning experiences.',
      'The live application is a functional development prototype for demonstration. It is not deployed in schools or approved for use with real student data.',
    ],
    role: [
      'Independently conceived, designed, and developed the platform, taking ownership of its architecture, user experience, application development, and deployment.',
      'Leveraged more than a decade of professional experience in enterprise training and educational software to translate established instructional workflows into an integrated digital learning platform.',
    ],
    highlights: [
      'Role-based authentication and dedicated educator and student workspaces.',
      'Classroom management, student enrollment, and student account creation.',
      'Searchable activity library with subject and grade-level filtering.',
      'Modular activity collections for structured lesson delivery.',
      'Configurable assessment assignments for educators and interactive activity completion for students.',
      'Student progress tracking and centralized educator reporting.',
      'Themeable user interface.',
    ],
    primaryLink: { label: 'Launch Live Application', url: 'https://learn.orcpoweredgames.com/' },
    gallery: [
      {
        src: 'media/learning-studio/screen_01.png',
        alt: 'GLP Learning Studio shared teacher and student sign-in screen',
        caption: 'Shared sign-in for teacher and student workspaces',
      },
      {
        src: 'media/learning-studio/screen_02.png',
        alt: 'GLP Learning Studio teacher overview with classrooms, students, assignments, activities, and results',
        caption: 'Teacher overview and classroom progress dashboard',
      },
      {
        src: 'media/learning-studio/screen_03.png',
        alt: 'GLP Learning Studio activity library with filters, activities, and collections',
        caption: 'Searchable activity library and collection tools',
      },
      {
        src: 'media/learning-studio/screen_04.png',
        alt: 'GLP Learning Studio student music terms matching activity',
        caption: 'Student assignment workspace and matching activity',
      },
    ],
  },
  {
    slug: 'ifiction-toolkit',
    title: 'iFiction Toolkit',
    pageHeading: 'iFiction Toolkit: Unity Tools for Interactive Fiction',
    seoTitle: 'iFiction Toolkit Unity Authoring Tools | Bill Hayes',
    seoDescription: 'ObjectiveEd’s reusable Unity and C# narrative framework let writers and QA independently produce and validate educational interactive fiction for iOS.',
    classification: 'Professional',
    description: 'A Unity narrative framework and authoring tools that let writers and QA independently build and test educational stories.',
    cardDescription: 'Educational content authoring',
    technologies: ['Unity', 'C#', 'iOS'],
    image: 'media/ifiction-toolkit/hero-image.png',
    cardImage: 'media/ifiction-toolkit/card-image.png',
    imageAlt: 'iFiction Toolkit hero image',
    imageCaption: 'iFiction Toolkit',
    accent: 'blue',
    featured: true,
    featuredOrder: 2,
    overview: [
      'iFiction Toolkit is a reusable interactive narrative framework and content authoring toolchain developed at ObjectiveEd for educational interactive fiction on iOS.',
      'The framework separated narrative production from application engineering. Writers and QA personnel could assemble, configure, and validate stories independently without involving an engineer at every stage. ObjectiveEd used the framework to produce approximately ten educational titles.',
    ],
    role: [
      'Architected and developed the Unity and C# narrative framework and integrated authoring tools as ObjectiveEd’s lead Unity developer.',
      'Worked with writers, content creators, and QA personnel to translate production requirements into reusable software systems and authoring workflows they could use independently.',
      'Owned narrative presentation, content integration, character configuration, voice integration, testing workflows, and iOS application deployment.',
    ],
    highlights: [
      'Reusable, data-driven narrative runtime and application infrastructure supporting approximately ten educational titles.',
      'Custom Unity editor tools for script importing and structured narrative content configuration.',
      'Character, dialogue, voice, scene, and story-state integration.',
      'Reader navigation, pause controls, and story-log interfaces.',
      'Authoring tools for non-engineering teams and independent content testing and validation by QA.',
    ],
    gallery: [
      {
        src: 'media/ifiction-toolkit/screenshot_01.png',
        alt: 'iFiction Toolkit screenshot 01',
        caption: 'iFiction Toolkit screenshot',
      },
      {
        src: 'media/ifiction-toolkit/screenshot_03.png',
        alt: 'iFiction Toolkit screenshot 03',
        caption: 'iFiction Toolkit screenshot',
      },
      {
        src: 'media/ifiction-toolkit/screenshot_05.png',
        alt: 'iFiction Toolkit screenshot 05',
        caption: 'iFiction Toolkit screenshot',
      },
      {
        src: 'media/ifiction-toolkit/screenshot_06.png',
        alt: 'iFiction Toolkit screenshot 06',
        caption: 'iFiction Toolkit screenshot',
      },
    ],
  },
  {
    slug: 'blv-first-steps',
    title: 'BLV First Steps',
    pageHeading: 'BLV FirstSteps: Accessible VoiceOver Training for Children',
    seoTitle: 'BLV FirstSteps VoiceOver Training App | Bill Hayes',
    seoDescription: 'An accessible Unity and C# iPad app that teaches VoiceOver gestures through guided games for blind and low-vision children ages 3–8.',
    classification: 'Professional',
    description: 'An accessible iPad learning app that teaches VoiceOver gestures through guided games for blind and low-vision children ages 3–8.',
    cardDescription: 'Accessible educational software',
    technologies: ['Unity', 'C#', 'iPad', 'Accessibility', 'VoiceOver', 'Interactive Training'],
    image: 'media/blv-first-steps/blv_hero.png',
    imageAlt: 'BLV FirstSteps accessible VoiceOver training app for children',
    imageCaption: 'BLV FirstSteps by ObjectiveEd',
    accent: 'blue',
    featured: true,
    featuredOrder: 3,
    overview: 'Built for ObjectiveEd as part of the BLV Steps product family, BLV FirstSteps is a comprehensive VoiceOver training app for blind and low-vision children ages 3–8. It combines accessible iPad interaction with guided, skill-building games that teach essential gestures while reinforcing nursery rhymes, grouping, counting, and other early-learning concepts. Designed for teachers of students with visual impairments and parents, the app automatically guides learners from goal to goal.',
    role: [
      'Built the Unity and C# application structure and iPad interaction workflow for ObjectiveEd.',
      'Organized chapters, lessons, goals, and reusable skill data into guided learning sequences with automatic progression.',
      'Implemented accessible navigation, settings, training-room activities, and VoiceOver gesture practice for children, TVIs, and parents.',
    ],
    highlights: [
      'VoiceOver gestures taught through accessible, play-based iPad activities.',
      'Data-driven chapter, lesson, goal, and skill organization with guided progression.',
      'Part of ObjectiveEd’s wider BLV Steps ecosystem for accessible skill development.',
    ],
    gallery: [
      {
        src: 'media/blv-first-steps/screenshot_01.png',
        alt: 'BLV First Steps screenshot 01',
        caption: 'BLV First Steps screenshot',
      },
      {
        src: 'media/blv-first-steps/screenshot_02.png',
        alt: 'BLV First Steps screenshot 02',
        caption: 'BLV First Steps screenshot',
      },
      {
        src: 'media/blv-first-steps/screenshot_03.png',
        alt: 'BLV First Steps screenshot 03',
        caption: 'BLV First Steps screenshot',
      },
      {
        src: 'media/blv-first-steps/screenshot_04.png',
        alt: 'BLV First Steps screenshot 04',
        caption: 'BLV First Steps screenshot',
      },
    ],
    externalLinks: [
      {
        label: 'BLV FirstSteps at ObjectiveEd',
        url: 'https://www.objectiveed.com/blvsteps.html',
      },
      {
        label: 'ObjectiveEd orientation and mobility games',
        url: 'https://helpbvi.objectiveed.com/om-games',
      },
    ],
  },
  {
    slug: 'raytheon-vr',
    title: 'Raytheon VR',
    pageHeading: 'Raytheon VR: Interactive Virtual Reality Experiences',
    seoTitle: 'Raytheon Virtual Reality Experiences | Bill Hayes',
    seoDescription: 'An internal VR initiative at Raytheon Professional Services that grew into enterprise training, technical demonstrations, and commercial engagements.',
    classification: 'Professional',
    description: 'An internal VR initiative that grew into enterprise training, client demonstrations, and commercial immersive projects.',
    cardDescription: 'Enterprise training innovation',
    technologies: ['Virtual Reality', 'HTC Vive', 'Interactive Training'],
    image: 'media/raytheon-vr/raytheon-vr-card.png',
    cardImage: 'media/raytheon-vr/raytheon-vr-card.png',
    imageAlt: 'Raytheon VR presentation artwork',
    imageCaption: 'Raytheon VR',
    accent: 'steel',
    featured: true,
    featuredOrder: 4,
    overview: [
      'These immersive training applications, interactive simulations, and demonstrations began as an internal research and development initiative at Raytheon Professional Services. It explored how emerging VR technology could support enterprise learning and technical training.',
      'The initiative earned executive sponsorship, supported client demonstrations and business development, and contributed to new commercial immersive training engagements.',
      'The footage below shows a controller-driven ATM security lesson and a room-scale vehicle configuration demo with paint, wheel, and environment controls.',
    ],
    role: [
      'Established an internal VR development capability through hands-on research, prototyping, software engineering, and technical demonstrations.',
      'Worked with instructional designers, subject matter experts, business development teams, and enterprise clients to translate technical training requirements into interactive experiences.',
      'Served as a primary Unity and VR developer across work involving John Deere, General Motors/ACDelco, DTE Energy, and NCR.',
      'Architected a multilingual John Deere training application that adapted detailed tractor CAD data for real-time use on Samsung Gear VR, supporting an approximately $250,000 commercial engagement.',
    ],
    highlights: [
      'Unity and C# immersive application development.',
      'Oculus Rift, HTC Vive, Samsung Gear VR, and Leap Motion integration, including room-scale headset and tracked controller interactions.',
      'Real-time optimization of detailed industrial CAD assets.',
      'Interactive technical training and equipment visualization.',
      'Multilingual training application architecture.',
      'Enterprise technology demonstrations and commercial prototypes.',
      'Collaboration with instructional designers and subject matter experts.',
    ],
    gallery: [
      {
        src: 'media/raytheon-vr/screenshot_01.jpg',
        alt: 'Raytheon VR screenshot 01',
        caption: 'Raytheon VR screenshot',
      },
      {
        src: 'media/raytheon-vr/screenshot_02.jpg',
        alt: 'Raytheon VR screenshot 02',
        caption: 'Raytheon VR screenshot',
      },
      {
        src: 'media/raytheon-vr/screenshot_03.jpg',
        alt: 'Raytheon VR screenshot 03',
        caption: 'Raytheon VR screenshot',
      },
      {
        src: 'media/raytheon-vr/screenshot_04.jpg',
        alt: 'Raytheon VR screenshot 04',
        caption: 'Raytheon VR screenshot',
      },
    ],
    youtubeIds: ['V17C75t4IX8'],
  },
  {
    slug: 'material-forge',
    title: 'Material Forge',
    pageHeading: 'Material Forge: PBR Material Production Tool',
    seoTitle: 'Material Forge PBR Developer Tool | Bill Hayes',
    seoDescription: 'A desktop production tool for preparing textures, validating PBR maps, previewing materials, and exporting Unity URP and itch.io packs.',
    classification: 'Developer Tool',
    description: 'A production tool for preparing, validating, previewing, and exporting PBR material packs.',
    cardDescription: 'Multimedia production tooling',
    technologies: ['Developer Tools', 'PBR Materials', 'Unity URP', 'Real-ESRGAN'],
    image: 'media/material-forge/hero-image.png',
    cardImage: 'media/material-forge/card-image.png',
    imageAlt: 'Material Forge hero image',
    imageCaption: 'Material Forge',
    accent: 'teal',
    featured: true,
    featuredOrder: 6,
    overview: 'Material Forge turns texture collections into validated PBR material packs. Its workflow prepares source images with Real-ESRGAN, previews albedo, normal, height, ambient-occlusion, roughness, and metallic maps, inspects results on a 3D mesh, and builds Unity URP or itch.io outputs.',
    role: [
      'Built the prepare, validate, preview, and output workflow for material-pack production.',
      'Integrated Real-ESRGAN source preparation and configurable export targets.',
      'Created map inspection, 3D material preview, progress, logging, and pack-default controls.',
    ],
    highlights: [
      'Real-ESRGAN-assisted source preparation.',
      'Validation and preview for core PBR texture maps.',
      'Unity URP and itch.io export workflows with pack-level defaults.',
    ],
    gallery: [
      {
        src: 'media/material-forge/screenshot_01.png',
        alt: 'Material Forge screenshot 01',
        caption: 'Material Forge screenshot',
      },
      {
        src: 'media/material-forge/screenshot_02.png',
        alt: 'Material Forge screenshot 02',
        caption: 'Material Forge screenshot',
      },
      {
        src: 'media/material-forge/screenshot_03.png',
        alt: 'Material Forge screenshot 03',
        caption: 'Material Forge screenshot',
      },
      {
        src: 'media/material-forge/screenshot_04.png',
        alt: 'Material Forge screenshot 04',
        caption: 'Material Forge screenshot',
      },
    ],
  },
  {
    slug: 'machine-elves',
    title: 'Machine Elves',
    pageHeading: 'Machine Elves: Multi-Agent AI Orchestration Platform',
    seoTitle: 'Machine Elves Multi-Agent AI Orchestration | Bill Hayes',
    seoDescription: 'A .NET and Tauri platform for coordinating AI agents, GOAP-driven virtual behavior, customizable workflows, tools, workers, and human review.',
    classification: 'Independent / R&D',
    description: 'A .NET orchestration backend and desktop command center for coordinating AI agents, GOAP behavior, and customizable workflows.',
    cardDescription: 'AI orchestration & automation',
    technologies: ['C#', '.NET', 'React', 'Tauri', 'AI Orchestration', 'GOAP'],
    image: 'media/machine-elves/machine-elves-hero.png',
    cardImage: 'media/machine-elves/machine-elves-card.png',
    imageAlt: 'Machine Elves Command Center showing AI agents in the Compound and a visual workflow',
    imageCaption: 'Machine Elves multi-agent Command Center and workflow environment',
    accent: 'purple',
    featured: true,
    featuredOrder: 5,
    umbrella: true,
    overview: 'Machine Elves is an AI agent orchestration layer and backend for coordinating multiple specialized agents across projects, tools, and repeatable workflows. A .NET backend manages canonical jobs, workflow state, tools, workers, messages, validation, and review, while a Tauri and React Command Center provides visual operations and workflow authoring. The Compound places agents in a shared virtual environment where GOAP-driven behavior, movement, needs, station use, and current work remain visible.',
    role: [
      'Designed and built the C# and .NET orchestration backend and the Tauri, React, and TypeScript Command Center.',
      'Implemented multi-agent jobs, workflow dependencies, tool and worker dispatch, validation, messaging, and human review checkpoints.',
      'Created the Compound virtual environment with GOAP planning, autonomous movement, needs, station use, and truthful agent-status reporting.',
    ],
    highlights: [
      'Visual workflow authoring that assigns steps, models, tools, inputs, and completion requirements to specialized agents.',
      'Canonical job lifecycle spanning queued, active, review, approved, complete, failed, and corrective states.',
      'Customizable research, writing, image-generation, software-development, and product-operation workflows.',
    ],
    gallery: [
      {
        src: 'media/machine-elves/screenshot-01.png',
        alt: 'Machine Elves Compound showing three AI agents, autonomous station use, status controls, and agent chat',
        caption: 'The Compound virtual environment makes multi-agent activity, GOAP behavior, and conversation visible',
      },
      {
        src: 'media/machine-elves/screenshot-02.png',
        alt: 'Machine Elves workflow library listing research, writing, image production, and test workflows',
        caption: 'Reusable workflow definitions coordinate agents across research, writing, and production tasks',
      },
      {
        src: 'media/machine-elves/screenshot-03.png',
        alt: 'Machine Elves visual workflow editor assigning connected tasks to different AI agents and models',
        caption: 'Visual workflow authoring with agent assignment, model selection, tools, instructions, and completion requirements',
      },
      {
        src: 'media/machine-elves/screenshot-04.png',
        alt: 'Machine Elves dockable workspace showing the Compound, a generated market intelligence report, and a terminal',
        caption: 'Dockable operations workspace combining agent presence, generated artifacts, files, previews, and terminals',
      },
      {
        src: 'media/machine-elves/screenshot-05.png',
        alt: 'Machine Elves canonical job ledger showing workflow states, progress, validation, and project scope',
        caption: 'Canonical job ledger for execution state, validation, review, completion, and corrective paths',
      },
    ],
  },
  {
    slug: 'job-goblin',
    title: 'Job Goblin',
    pageHeading: 'Job Goblin: Market Research and Lead Generation Tool',
    seoTitle: 'Job Goblin Market Research and Lead Generation | Bill Hayes',
    seoDescription: 'A Tauri desktop tool for market research, lead generation, opportunity tracking, and AI-assisted outreach across personal, business, and product identities.',
    classification: 'Independent / Product',
    description: 'A profile-aware market research and lead generation tool for discovering job, development, and outreach opportunities.',
    technologies: ['Tauri', 'Rust', 'React', 'SQLite', 'TypeScript', 'AI Workflows'],
    image: 'media/job-goblin/job-goblin-hero.png',
    cardImage: 'media/job-goblin/job-goblin-card.png',
    imageAlt: 'Job Goblin market research and lead discovery interface',
    imageCaption: 'Job Goblin market research and lead discovery workspace',
    accent: 'green',
    parentId: 'machine-elves',
    overview: 'Job Goblin is a desktop lead-generation and opportunity-management tool that scouts public sources for open and potential employment, contract, development, and outreach opportunities. Research is ranked against customizable search identities, allowing the same workflow to represent a personal professional profile, a business brand, or an individual product. Qualified leads can move into persistent company, opportunity, application, correspondence, and follow-up tracking.',
    role: [
      'Designed and built the Tauri desktop application with a Rust backend, React and TypeScript interface, and local SQLite persistence.',
      'Implemented profile-aware market research that ranks prospective companies and opportunities against customizable roles and identities.',
      'Built workflows for tracking companies, opportunities, applications, correspondence, follow-ups, and editable outreach drafts.',
    ],
    highlights: [
      'Public-source discovery feed with ranked prospects, source evidence, and an explanation of why each lead surfaced.',
      'Customizable personal, business, and product identities for targeted research and outreach.',
      'Local-first SQLite records with optional AI-assisted company assessment and outreach drafting.',
    ],
    gallery: [
      {
        src: 'media/job-goblin/screenshot-01.png',
        alt: 'Job Goblin dashboard showing tracked companies, opportunities, activity, and a research briefing',
        caption: 'Daily overview of tracked companies, opportunities, activity, and new research signals',
      },
      {
        src: 'media/job-goblin/screenshot-02.png',
        alt: 'Job Goblin company workspace showing research assessment and an editable outreach draft',
        caption: 'Company research, opportunity assessment, identity selection, and editable outreach drafting',
      },
      {
        src: 'media/job-goblin/screenshot-03.png',
        alt: 'Job Goblin discovery feed showing ranked prospects and supporting source evidence',
        caption: 'Profile-aware discovery results with rankings, source evidence, and lead actions',
      },
    ],
  },
  {
    slug: 'blightstorm',
    title: 'Blightstorm',
    pageHeading: 'Blightstorm: Unity Bullet-Hell Action Game',
    seoTitle: 'Blightstorm Unity Action Game | Bill Hayes',
    seoDescription: 'An original Unity and C# bullet-hell action game featuring dense projectile patterns, combat encounters, and a dark fantasy presentation.',
    classification: 'Independent',
    description: 'An original Unity and C# bullet-hell action game with dense projectile combat.',
    technologies: ['Unity', 'C#', 'Gameplay Systems'],
    image: 'media/blightstorm/Store_capsule.png',
    cardImage: 'media/blightstorm/blightstorm_card_image.png',
    imageAlt: 'Blightstorm game screenshot',
    imageCaption: 'Blightstorm gameplay screenshot',
    accent: 'amber',
    overview: 'Blightstorm is an original bullet-hell action game built with Unity and C#. Players navigate dense projectile patterns and combat encounters presented through a dark fantasy visual style.',
    role: [
      'Developed the original game and its gameplay systems in Unity and C#.',
      'Built combat encounters around dense projectile patterns and player movement.',
      'Prepared the Steam presentation, gameplay screenshots, and trailer.',
    ],
    highlights: [
      'Projectile-heavy action combat built in Unity.',
      'C# gameplay systems for enemies, attacks, and player interaction.',
      'Published Steam presence with a Bullet Fest trailer.',
    ],
    gallery: [
      {
        src: 'media/blightstorm/scrrenshot_06.png',
        alt: 'Blightstorm screenshot 06',
        caption: 'Blightstorm gameplay screenshot',
      },
      {
        src: 'media/blightstorm/scrrenshot_07.png',
        alt: 'Blightstorm screenshot 07',
        caption: 'Blightstorm gameplay screenshot',
      },
      {
        src: 'media/blightstorm/scrrenshot_08.png',
        alt: 'Blightstorm screenshot 08',
        caption: 'Blightstorm gameplay screenshot',
      },
      {
        src: 'media/blightstorm/scrrenshot_09.png',
        alt: 'Blightstorm screenshot 09',
        caption: 'Blightstorm gameplay screenshot',
      },
    ],
    youtubeIds: ['Hx9EIMSXlSE'],
    externalLinks: [
      {
        label: 'Blightstorm on Steam',
        url: 'https://store.steampowered.com/app/3342950/Blightstorm/',
        icon: 'media/icons/steam.svg',
      },
    ],
  },
  {
    slug: 'orc-powered-games',
    title: 'Orc Powered Games',
    pageHeading: 'Orc Powered Games: Games, Frameworks, and Developer Tools',
    seoTitle: 'Orc Powered Games | Unity Games and Tools | Bill Hayes',
    seoDescription: 'Independent Unity and C# game development spanning original games, reusable gameplay frameworks, developer tools, and digital asset products.',
    classification: 'Independent / Commercial',
    description: 'Independent Unity game development across original games, frameworks, tools, and digital assets.',
    technologies: ['Unity', 'C#', 'Games', 'Developer Tools'],
    image: 'media/orc-powered-games/orc-powered-hero.png',
    cardImage: 'media/orc-powered-games/orc-powered-card.png',
    imageAlt: 'Orc Powered Games hero image',
    imageCaption: 'Orc Powered Games',
    accent: 'green',
    umbrella: true,
    overview: 'Orc Powered Games is an independent development and publishing operation encompassing original games, reusable Unity and C# frameworks, developer tools, and digital asset products.',
    role: [
      'Developed original games and shared Unity gameplay technology.',
      'Built reusable frameworks and production tools that support multiple projects.',
      'Managed product development across games, tools, and digital assets.',
    ],
    highlights: [
      'Unity and C# foundations shared across independent projects.',
      'GameCore modular gameplay framework.',
      'Combined game, tool, framework, and asset-product development.',
    ],
  },
]

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)
export const getChildren = (slug: string) => projects.filter((project) => project.parentId === slug)
