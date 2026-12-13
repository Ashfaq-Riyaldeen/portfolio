"use client";
import { useEffect } from "react";
export function AdminActivity({ basePath }: { basePath: string }) {
  useEffect(() => {
    let lastReport = 0;
    let lastActivity = Date.now();
    let busy = false;
    const channel = new BroadcastChannel("portfolio-admin-activity");
    channel.onmessage = (e) => {
      if (e.data === "logout") location.replace(basePath + "/login");
      else if (typeof e.data === "number")
        lastActivity = Math.max(lastActivity, e.data);
    };
    const login = () => {
      channel.postMessage("logout");
      location.replace(basePath + "/login");
    };
    const expire = () => {
      void fetch(basePath + "/logout", { method: "POST" }).finally(login);
    };
    const activity = async () => {
      if (Date.now() - lastActivity >= 900000) {
        expire();
        return;
      }
      lastActivity = Date.now();
      channel.postMessage(lastActivity);
      if (busy || Date.now() - lastReport < 30000 || document.hidden) return;
      busy = true;
      lastReport = Date.now();
      try {
        const result = await fetch(basePath + "/activity", { method: "POST" });
        if (!result.ok) login();
        else channel.postMessage(lastActivity);
      } catch {
      } finally {
        busy = false;
      }
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((event) =>
      window.addEventListener(event, activity, { passive: true }),
    );
    const timer = setInterval(() => {
      if (Date.now() - lastActivity >= 900000) expire();
    }, 5000);
    void activity();
    return () => {
      clearInterval(timer);
      channel.close();
      events.forEach((event) => window.removeEventListener(event, activity));
    };
  }, [basePath]);
  return null;
}
