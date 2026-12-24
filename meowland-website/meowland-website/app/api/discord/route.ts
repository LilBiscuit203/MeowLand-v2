import { NextResponse } from "next/server";
import { fallbackData, ICON_URL, INVITE_URL } from "@/lib/discord";

export const revalidate = 60;

export async function GET() {
  try {
    const response = await fetch(
      "https://discord.com/api/v10/invites/mewland?with_counts=true",
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      return NextResponse.json({ ...fallbackData, live: false }, { status: 200 });
    }

    const invite = await response.json();
    const guild = invite.guild ?? {};

    return NextResponse.json({
      name: guild.name ?? fallbackData.name,
      description: guild.description ?? fallbackData.description,
      iconUrl: guild.icon
        ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=512`
        : ICON_URL,
      inviteUrl: INVITE_URL,
      members: invite.approximate_member_count ?? fallbackData.members,
      online: invite.approximate_presence_count ?? fallbackData.online,
      boosts: guild.premium_subscription_count ?? fallbackData.boosts,
      boostTier: guild.premium_tier ?? fallbackData.boostTier,
      tag: fallbackData.tag,
      live: true,
    });
  } catch {
    return NextResponse.json({ ...fallbackData, live: false }, { status: 200 });
  }
}
