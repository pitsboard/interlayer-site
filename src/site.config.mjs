// All copy, links and placeholders for the site live here.
// Copy is temporary: edit the strings below to change the site text.

export const product = {
  name: "InterLayer",
  // Shown in the browser tab and search results.
  title: "InterLayer — Your workspace, wherever you go.",
  description: "A touch control layer for your Mac. Use your iPad as a touch panel with Sidecar.",
  // App icon (public/icon.png). Header, Download section and browser tab.
  icon: "/icon.png",
};

// "coming-soon": the Download buttons are shown disabled.
// "available":   the Download buttons link to `url`.
// The DMG is published as a GitHub Release (Pre-release) on the public
// distribution repository (no source code).
export const download = {
  status: "available",
  version: "0.1.0-beta.2",
  url: "https://github.com/operon-design-lab/interlayer-releases/releases/download/v0.1.0-beta.2/InterLayer-0.1.0-beta.2-arm64.dmg",
  label: "Download Free Beta",
  comingSoonLabel: "Download Free Beta",
  platform: "Free Beta for macOS",
  note: "Free to use. No subscription required.",
  supportingText: "Apple Silicon · macOS 26+",
};

// Media: put files in /public/media/ and set `src` (e.g. "/media/hero.mp4").
// Supported: .mp4 / .webm (looping, muted video) and .gif / .png / .jpg / .webp / .svg.
// Leave `src` empty to show a grey placeholder with the label.
export const home = {
  hero: {
    eyebrow: "InterLayer",
    heading: "Your workspace, wherever you go.",
    lead: "A customizable control layer for your Mac. Create buttons and dials, then control your apps with an iPad via Sidecar — or simply use your mouse.",
    media: { src: "/media/il_lp_hero.png", alt: "InterLayer running on a Mac and an iPad", label: "Hero image / video — Mac + iPad", ratio: "16 / 9" },
  },
  sidecar: {
    heading: "Your iPad, as a touch panel.",
    lead: "Connect your iPad with Sidecar and control the app on your Mac by touch. A mouse works too.",
    media: { src: "/media/il_lp1.png", alt: "InterLayer on an iPad next to a Mac", label: "Sidecar image — iPad as a touch panel", ratio: "16 / 9" },
  },
  anywhere: {
    heading: "Right where you need it.",
    lead: "No iPad needed. Bring up your controls anywhere on your Mac, right where your cursor is.",
    media: { src: "/media/il_lp2.png", alt: "InterLayer controls shown at the cursor on a Mac", label: "Image — controls at the cursor on a Mac", ratio: "16 / 9" },
  },
  useCases: {
    heading: "Built for the way you work.",
    items: [
      {
        title: "Shortcuts",
        text: "Send the shortcuts you use most with a single touch.",
        media: { src: "/media/il_lp3.png", alt: "Shortcut buttons", label: "Use case image — Shortcuts", ratio: "4 / 3" },
      },
      {
        title: "Media",
        text: "Play, pause and change the volume without leaving your work.",
        media: { src: "/media/il_lp4.png", alt: "Media controls", label: "Use case image — Media", ratio: "4 / 3" },
      },
      {
        title: "Creative tools",
        text: "Keep the controls of your creative apps on a panel at hand.",
        media: { src: "/media/il_lp5.png", alt: "Controls for a creative app", label: "Use case image — Creative tools", ratio: "4 / 3" },
      },
    ],
  },
  studio: {
    heading: "Make it yours.",
    lead: "Arrange parts, assign commands and change the look in Studio.",
    media: { src: "/media/il_lp6_2.png", alt: "InterLayer Studio", label: "Studio screenshot", ratio: "1200 / 550" },
  },
  // Text between the Studio image and the three columns.
  studiosIntro: {
    heading: "From idea to interface.",
    lines: [
      "Turn your ideas into interactive controls.",
      "Choose your parts, connect commands, and customize everything visually.",
    ],
  },
  // Three columns under the Studio image.
  studios: [
    {
      title: "Overlay Studio",
      paragraphs: [
        "Create custom control layouts with buttons, dials, sliders, and more. Assign commands and organize your controls into profiles, layers, and pages for any workflow.",
      ],
      media: { src: "/media/il_lp7.png", alt: "Overlay Studio", label: "Overlay Studio image", ratio: "3 / 2" },
    },
    {
      title: "Design Studio",
      paragraphs: [
        "Customize colors, shapes, gradients, and visual styles to make every control your own. Create original designs, build on presets, and share them through export and import.",
      ],
      media: { src: "/media/il_lp8.png", alt: "Design Studio", label: "Design Studio image", ratio: "3 / 2" },
    },
    {
      title: "Plugin Studio",
      note: "Planned for a future beta.",
      paragraphs: [
        "Connect with external applications to exchange data, display live information, and create dynamic controls that respond to changes in real time.",
      ],
      media: { src: "/media/il_lp9.png", alt: "Plugin Studio", label: "Plugin Studio image", ratio: "3 / 2" },
    },
  ],
  download: {
    heading: "Make your Mac yours.",
    lead: "InterLayer is free to try. Download the beta and start creating your own controls.",
    supportingText: `Version ${download.version} · Apple Silicon · macOS 26+`,
  },
  information: {
    heading: "Information",
    items: [
      {
        title: "System Requirements",
        bullets: [
          "Mac with Apple Silicon (M1 or later)",
          "macOS 26 or later",
          "macOS 27 or later for direct touchscreen use on supported Macs",
          "iPad with Sidecar support for touch-panel use",
        ],
        paragraphs: [
          "InterLayer also works with a mouse or trackpad. An iPad is not required.",
        ],
      },
      {
        title: "Free Beta & Pricing",
        paragraphs: [
          "InterLayer is currently available as a free beta.",
          "We intend to keep its core features free, even after the beta period.",
          "Optional paid features or services may be introduced in the future.",
        ],
      },
      {
        title: "Help & Documentation",
        paragraphs: [
          "Documentation and guides are available on GitHub.",
          "You can also share the documentation with your preferred AI assistant to get help with setup, customization, or Plugin development.",
        ],
        // Set `href` when the public documentation is ready for this version
        // (e.g. https://github.com/operon-design-lab/interlayer-docs).
        link: {
          label: "View Documentation ↗",
          href: "",
        },
      },
      {
        title: "Plugins & Community",
        paragraphs: [
          "InterLayer supports custom Profiles, Plugins, and Packs.",
          "You are welcome to create, export, and share your own creations.",
          "We are also developing the InterLayer Library, a place to discover and share community creations.",
          "Policies for commercial distribution may evolve as the ecosystem develops.",
        ],
        // Set `href` when the InterLayer Library is ready for public promotion.
        link: {
          label: "InterLayer Library ↗",
          href: "",
        },
      },
      {
        title: "Distribution & Intellectual Property",
        paragraphs: [
          "Creators are responsible for ensuring they have the necessary rights to use and distribute their content, including images, icons, logos, designs, and code.",
          "InterLayer does not grant rights to third-party intellectual property or endorse independent third-party creations.",
          "Content published through the official InterLayer Library may be reviewed or removed if it infringes third-party rights or violates our policies.",
          "For intellectual property concerns, please contact us.",
        ],
        link: {
          label: "Contact ↗",
          href: "/company#contact",
        },
      },
      {
        title: "Open Development",
        paragraphs: [
          "InterLayer is not currently open source.",
          "However, we plan to gradually publish selected components, technical documentation, and development resources.",
          "Our goal is to make InterLayer easier to extend, customize, and build upon.",
        ],
      },
    ],
  },
};

// Build target:
// - "operon" (default / GitHub Pages -> operondesign.com)
// - "interlayer" (Cloudflare Pages with CF_PAGES=1 or SITE_TARGET=interlayer -> inter-layer.app)
export const siteTarget =
  process.env.SITE_TARGET ||
  (process.env.CF_PAGES === "1" ? "interlayer" : "operon");

export const portal = {
  title: "OPERON DESIGN LAB",
  subtitle: "Independent Hardware & Software Studio",
  projects: [
    {
      id: "01",
      name: "InterLayer",
      tagline: "A customizable interface for your Mac.",
      description:
        "Turn your iPad into a flexible control surface. Create custom layouts, shortcuts, and interactive controls for your favorite applications.",
      meta: "SOFTWARE · macOS",
      href: "https://inter-layer.app/",
      linkLabel: "Explore InterLayer ↗",
    },
    {
      id: "02",
      name: "PitsBoard",
      tagline: "A new approach to tactile control.",
      description:
        "A modular hardware interface combining touch, pressure sensing, and haptic feedback. Designed to bring physical interaction to digital workflows.",
      meta: "HARDWARE · IN DEVELOPMENT",
      href: "https://pitsboard.com/",
      linkLabel: "Explore PitsBoard ↗",
    },
    {
      id: "03",
      name: "Touch Dial",
      tagline: "A physical controller, reimagined.",
      description:
        "An experimental compact controller exploring touch, pressure, and tactile feedback in a single device.",
      meta: "HARDWARE · COMING SOON",
      href: "",
      linkLabel: "",
    },
  ],
};

export const company = {
  name: "OPERON DESIGN LAB LLC",
  // Page heading: the main name large, the suffix small on its own line.
  heading: { main: "OPERON DESIGN LAB", suffix: "LLC" },
  tagline: "Software, interaction and input-device development.",
  products: [
    { name: "InterLayer", href: "https://inter-layer.app/" },
    { name: "PitsBoard", href: "https://pitsboard.com/" },
  ],
  details: [
    { label: "Company name", value: "OPERON DESIGN LAB LLC" },
    // Each line of the address is shown on its own line.
    { label: "Address", value: ["AKASAKA FRONT TOWN 3F", "4-8-19 Akasaka, Minato-ku, Tokyo, Japan"] },
    { label: "Founded", value: "2026" },
  ],
  contact: {
    // Set `email` to show a mailto link; until then the placeholder text is shown.
    email: "contact@operondesign.com",
    placeholder: "[Contact email]",
  },
};

export const footer = {
  copyright: "© OPERON DESIGN LAB",
  links: [
    { label: "Discord", href: "https://discord.gg/JcW9V68KWR" },
    { label: "X", href: "https://x.com/operondesign" },
  ],
};
