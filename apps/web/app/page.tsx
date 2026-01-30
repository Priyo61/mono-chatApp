"use client";
import { TextInput } from "@repo/ui/TextInput";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        justifyItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <TextInput placeholder="room name"></TextInput>

        <button
          onClick={() => {
            router.push("/chat/123");
          }}
        >
          Join
        </button>
      </div>
    </div>
  );
}
