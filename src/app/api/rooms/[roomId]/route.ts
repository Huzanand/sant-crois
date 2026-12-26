import { NextRequest, NextResponse } from "next/server";
import { backendRoomUrl } from "../backendRoomUrl";

export async function GET(
    request: NextRequest,
    { params }: { params: { roomId: string } }
) {
    const url = backendRoomUrl(params.roomId);
    if (!url) {
        return NextResponse.json({ error: "Invalid room id" }, { status: 400 });
    }

    try {
        const res = await fetch(url, {
            next: { revalidate: 0 },
        });

        if (!res.ok) {
            console.error("Failed to fetch from backend:", res.statusText);
            return NextResponse.json({ error: "Failed to fetch room" }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (err) {
        console.error("Get room request error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
