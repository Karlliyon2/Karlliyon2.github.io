// Central site configuration for TOTK Xbox UWP.
// Edit this single file to update handles, release mode, links, screenshots, or wallets.

window.SITE_CONFIG = {
  projectName: "TOTK Xbox UWP",
  devHandle: "karlliyon2",
  coDevHandle: "Co-Developer",
  version: "v1.0.68.3 (.23)",
  releaseMode: "live", // "coming-soon" | "live"
  targetHardware: "Xbox Series X Dev Mode (5,120 MiB Game Mode)",

  // Replace placeholders once your new public accounts are created.
  links: {
    github: "https://github.com/karlliyon2/totk-xbox-uwp",
    releases: "https://github.com/karlliyon2/totk-xbox-uwp/releases",
    mesaPatches: "https://github.com/karlliyon2/totk-xbox-uwp/tree/main/patches/mesa",
    upstream: "https://github.com/valentderah/totk-pc-recomp",
    youtube: "#",
    githubSponsors: "https://github.com/sponsors/karlliyon2",
    patreon: "#",
    discordPrimary: "#",
    discordSecondary: "#"
  },

  // Optional crypto tip addresses. Empty strings stay hidden on the page.
  crypto: {
    usdt: "",
    btc: "",
    ltc: ""
  },

  // Drop real 4K screenshots from Xbox into assets/ with these exact filenames.
  // Until those files exist, the page renders clean technical preview frames.
  media: {
    hero: "assets/hero.jpg",
    shots: [
      { src: "assets/shot-01.jpg", key: "shot1" },
      { src: "assets/shot-02.jpg", key: "shot2" },
      { src: "assets/shot-03.jpg", key: "shot3" }
    ]
  },

  // Local USB permission command for Xbox Dev Mode removable storage.
  usbAclCommand: 'icacls "<USB_DRIVE>:\\totk_data" /grant "*S-1-15-2-1:(OI)(CI)(RX)" /T'
};
