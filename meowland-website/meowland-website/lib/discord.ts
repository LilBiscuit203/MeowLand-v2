export const INVITE_CODE = "mewland";
export const INVITE_URL = `https://discord.gg/${INVITE_CODE}`;
export const GUILD_ID = "1207785583125209098";
export const ICON_HASH = "28b1b5e312dec08114dcbdd1a3f99f67";
export const ICON_URL = `https://cdn.discordapp.com/icons/${GUILD_ID}/${ICON_HASH}.png?size=512`;

export type MeowlandData = {
  name: string;
  description: string;
  iconUrl: string;
  inviteUrl: string;
  members: number;
  online: number;
  boosts: number;
  boostTier: number;
  tag: string;
};

export const fallbackData: MeowlandData = {
  name: "𝐌𝐞𝐨𝐰𝐋𝐚𝐧𝐝",
  description:
    "Welcome to 𝐌𝐞𝐨𝐰𝐋𝐚𝐧𝐝 🐾 — The official community server of Mew & Gxnai! Hang out, chat, level up to unlock exclusive cat roles, and enjoy a chill, friendly, and drama-free space. Join the adventure right meow! ✨",
  iconUrl: ICON_URL,
  inviteUrl: INVITE_URL,
  members: 4628,
  online: 1390,
  boosts: 188,
  boostTier: 3,
  tag: "Meow",
};
