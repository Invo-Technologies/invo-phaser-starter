/**
 * INVO: your game's economy, in one place. The server enforces it (prices, limits, who owns
 * what) and the browser shows it, so edit it here and both sides agree.
 *
 * - PREMIUM currency ("Gems") is your game's INVO currency. Players buy it with real money
 *   through INVO's hosted checkout; INVO holds it. Its name should match the currency you
 *   created in the INVO console.
 * - SOFT currency ("Coins") is earned by playing and kept in your server's own ledger.
 * - Items cost one or the other. When a player spends Gems, 95% of the price is yours and 5%
 *   is INVO's fee. INVO works it out; nothing here needs to do that maths.
 * - A Gem pack costs at least $2.99: INVO refuses a smaller card purchase. `amount` is only
 *   the number shown on the pack. INVO credits 10 Gems per dollar, unless your currency has
 *   another rate, so keep the two in step.
 */
import type { GameEconomyConfig } from "@invonetwork/web-sdk/game";

/** Item ids the game code checks. Keep them in sync with `items` below. */
export const ITEMS = {
  /** Premium cosmetic: turns the orb gold. */
  goldenOrb: "golden_orb",
  /** Soft upgrade: taps once a second for you, stacks up to 5. */
  autoTapper: "auto_tapper",
} as const;

export const economy: GameEconomyConfig = {
  premium: {
    name: "Gems",
    packs: [
      { id: "gems_small", name: "Handful of Gems", usdAmount: "3.00", amount: 30 },
      { id: "gems_large", name: "Chest of Gems", usdAmount: "10.00", amount: 100 },
    ],
  },
  soft: {
    name: "Coins",
    startingBalance: 25,
  },
  items: [
    {
      id: ITEMS.goldenOrb,
      name: "Golden Orb",
      description: "A gilded orb with a warm glow. Purely cosmetic.",
      category: "cosmetic",
      currency: "premium",
      price: 50,
      color: "#F4C04A",
      icon: "◉",
    },
    {
      id: ITEMS.autoTapper,
      name: "Auto-Tapper",
      description: "Taps once a second for you. Stacks up to 5.",
      category: "upgrade",
      currency: "soft",
      price: 30,
      maxOwned: 5,
      color: "#3FD0C9",
      icon: "⟳",
    },
  ],
};
