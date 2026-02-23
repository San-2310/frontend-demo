import { useEffect, useState } from "react";

const AUTH_URL = import.meta.env.VITE_AUTHENTICATE;
const SESSION_URL = import.meta.env.VITE_GET_SESSION_INFO;

export default function useSSO() {
  const [loading, setLoading] = useState(true);
  const [isAuth, setAuth] = useState(false);

  useEffect(() => {
    const callSSO = async () => {
      try {
        const res = await fetch(AUTH_URL, {
          method: "POST",
          credentials: "include",
          headers: {
            "Accept-API-Version": "protocol=1.0,resource=2.1",
            "X-Requested-With": "XMLHttpRequest",
            "X-Client-Id": "ABSU",
            "X-Client-Secret": "absu@123",
          },
        });

        const data = await res.json();
        const token = data?.tokenId;

        if (!token) throw new Error("No token");

        const session = await fetch(SESSION_URL, {
          method: "POST",
          headers: {
            "Accept-API-Version": "resource=2.0,protocol=1.0",
            AMToken: token,
          },
        });

        const sessionData = await session.json();
        const groupStr =
          sessionData?.properties?.["am.protected.memberOf"] || "";

        const grouplist = ["allowed-group-1", "allowed-group-2"];

        if (grouplist.some((g) => groupStr.includes(g))) {
          setAuth(true);
        }
      } catch (err) {
        console.error("SSO Error:", err);
      } finally {
        setLoading(false);
      }
    };

    callSSO();
  }, []);

  return { loading, isAuth };
}
