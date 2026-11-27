import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Provisioning is not configured. This project is currently a frontend demo."
    },
    { status: 503 }
  );
}
