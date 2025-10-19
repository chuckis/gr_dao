import React from "react";

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Grassroots DAO — minimal frontend</h1>
      <p>Запустите <code>npm run dev</code> в папке <code>app</code> и подключите кошелёк (Phantom).</p>
      <p>Frontend - лишь заглушка: использовать Anchor client для вызовов программы (join/reward/propose).</p>
    </main>
  );
}