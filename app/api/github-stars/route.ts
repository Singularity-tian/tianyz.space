import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  try {
    const res = await fetch(
      "https://api.github.com/repos/Singularity-tian/agentscore",
      { next: { revalidate: 3600 } }
    );
    const data = await res.json();
    return NextResponse.json({ stars: data.stargazers_count });
  } catch {
    return NextResponse.json({ stars: null });
  }
}
