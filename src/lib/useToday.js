import { useEffect, useState } from "react";
import { todayKey } from "./daily.js";

// Today's puzzle date. Updates by itself if the page is open at midnight.
export default function useToday() {
  const [today, setToday] = useState(todayKey);

  useEffect(() => {
    const check = () => setToday(todayKey());
    const id = setInterval(check, 1000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  return today;
}
