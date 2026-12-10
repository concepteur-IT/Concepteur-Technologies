import { CLIENTS } from "@/data/redesign/home";

export default function ClientStrip() {
  return (
    <section className="band-logos" aria-label="Clients and partners">
      <div className="wrap">
        <p>{CLIENTS.label}</p>
        <ul style={{ display: "contents" }}>
          {CLIENTS.names.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
