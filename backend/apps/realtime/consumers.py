import asyncio
import random

from channels.generic.websocket import AsyncJsonWebsocketConsumer


class StatsConsumer(AsyncJsonWebsocketConsumer):
    async def connect(self):
        await self.accept()
        self.keep_streaming = True
        await self.send_json({"type": "connected", "message": "Live placement stats connected"})
        asyncio.create_task(self.stream_stats())

    async def disconnect(self, close_code):
        self.keep_streaming = False

    async def stream_stats(self):
        while getattr(self, "keep_streaming", False):
            await self.send_json(
                {
                    "type": "stats",
                    "activeCounsellors": random.randint(6, 14),
                    "demoSlotsToday": random.randint(18, 42),
                    "recentPlacements": random.randint(3, 9),
                }
            )
            await asyncio.sleep(8)
