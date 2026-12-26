import { NextRequest, NextResponse } from "next/server";
import { backendRoomUrl } from "../../backendRoomUrl";

export async function POST(request: NextRequest, { params }: { params: { roomId: string } }) {
    const url = backendRoomUrl(params.roomId);
    if (!url) {
        return NextResponse.json({ error: "Invalid room id" }, { status: 400 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    try {
        const res = await fetch(`${url}/answers`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            console.error("Failed to send answers to backend:", res.statusText);
            return NextResponse.json({ error: "Failed to send answers" }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (err) {
        console.error("Send answers request error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
