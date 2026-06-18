import { useEffect, useState } from "react";

const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || (import.meta.env.DEV ? "ws://127.0.0.1:8000" : "");

export function useLiveStats() {
  const [liveStats, setLiveStats] = useState({
    activeCounsellors: 10,
    demoSlotsToday: 24,
    recentPlacements: 5,
    connected: false,
  });

  useEffect(() => {
    if (!WS_BASE_URL) {
      return undefined;
    }

    const socket = new WebSocket(`${WS_BASE_URL}/ws/stats/`);

    socket.onmessage = (event) => {
      let payload;
      try {
        payload = JSON.parse(event.data);
      } catch {
        return;
      }
      if (payload.type === "connected") {
        setLiveStats((current) => ({ ...current, connected: true }));
      }
      if (payload.type === "stats") {
        setLiveStats({ ...payload, connected: true });
      }
    };

    socket.onclose = () => {
      setLiveStats((current) => ({ ...current, connected: false }));
    };

    return () => socket.close();
  }, []);

  return liveStats;
}
