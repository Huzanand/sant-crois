/** @jest-environment node */
import { NextRequest } from "next/server";
import { GET } from "./[roomId]/route";
import { POST } from "./[roomId]/answers/route";

const BACKEND = "http://localhost:8080";
const reply = (body: string, status = 200) =>
    (global.fetch = jest.fn().mockResolvedValue(new Response(body, { status })));
const get = (roomId: string) =>
    GET(new NextRequest("http://site/api"), { params: { roomId } });
const post = (roomId: string, body: string) =>
    POST(new NextRequest("http://site/api", { method: "POST", body }), {
        params: { roomId },
    });

describe("room API routes (M-1)", () => {
    beforeEach(() => {
        jest.spyOn(console, "error").mockImplementation(() => {});
    });
    afterEach(() => jest.restoreAllMocks());

    it("passes the room and the answers through", async () => {
        const fetchRoom = reply('{"id":1}');
        expect(await (await get("room-1")).json()).toEqual({ id: 1 });
        expect(fetchRoom.mock.calls[0][0]).toBe(`${BACKEND}/rooms/room-1`);

        const send = reply("[]");
        const res = await post("room-1", '[{"taskId":"1"}]');
        expect(res.status).toBe(200);
        expect(send).toHaveBeenCalledWith(
            `${BACKEND}/rooms/room-1/answers`,
            expect.objectContaining({ body: '[{"taskId":"1"}]' }),
        );
    });

    it("does not let the room id change the backend path", async () => {
        const call = reply("{}");
        await get("../exercises/filters");
        expect(call.mock.calls[0][0]).toBe(
            `${BACKEND}/rooms/..%2Fexercises%2Ffilters`,
        );

        expect((await get("..")).status).toBe(400);
        expect((await post("..", "[]")).status).toBe(400);
        expect(call).toHaveBeenCalledTimes(1);
    });

    it("returns the error status when answers are not accepted", async () => {
        reply('{"message":"no"}', 404);
        expect((await post("room-1", "[]")).status).toBe(404);

        reply("<html>", 200);
        expect((await post("room-1", "[]")).status).toBe(500);

        expect((await post("room-1", "not json")).status).toBe(400);
    });
});
