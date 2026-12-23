// Sound is switched off on this page. This stub keeps the interface that
// the rest of the Helios code calls, and does nothing.
export const SOUND_PACK_ORDER = ["flight"];
export const SOUND_PACKS = { flight: { hint: "", short: "" } };

export class HeliosAudioEngine {
  constructor() {
    this.enabled = false;
    this.unlocked = false;
    this.ctx = null;
    this.pack = "flight";
    return new Proxy(this, {
      get(target, prop) {
        if (prop in target) return target[prop];
        if (prop === "getVuLevels") return () => [0, 0, 0, 0];
        return () => {};
      },
    });
  }
}
