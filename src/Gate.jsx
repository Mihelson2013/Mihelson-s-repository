import { useState } from "react";
import { supabase } from "./supabase";
import { useEffect } from "react";
import Login from "./Login";
import Profile from "./Profile";
export default function Gate({ onSession }) {
  const [session, setSession] = useState(undefined);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let stop = () => {};
    async function start() {
      const { data } = await supabase.auth.getSession();
      onSession(data.session);
      setLoading(false);
      setSession(data.session);
      const { data: sub } = await supabase.auth.onAuthStateChange(
        (event, newSession) => {
          onSession(newSession);
          setSession(newSession);
        }
      );
      stop = () => sub.subscription.unsubscribe();
    }
    start();
    return () => stop();
  }, []);
  useEffect(() => {
    async function createProfileNote() {
      await supabase.from("Accounts").upsert({
        id: session.user.id,
        email: session.user.email,
      });
    }
    if (session?.user) createProfileNote();
  }, [useEffect]);
  let content;
  if (session === undefined) {
    content = <div>Загрузка...</div>;
  } else if (session === null) {
    content = <Login session={session} />;
  } else {
    content = <Profile session={session} />;
  }
  if (loading) return <div>Загрузка...</div>;
  return null;
}
