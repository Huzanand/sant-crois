const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

// The id comes from the address bar, so it must not be able to change the backend path
export const backendRoomUrl = (roomId: string): string | null => {
    if (!roomId || roomId === "." || roomId === "..") return null;
    return `${BASE_URL}/rooms/${encodeURIComponent(roomId)}`;
};
