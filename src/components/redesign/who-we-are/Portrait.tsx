import Image from "next/image";
import type { Person } from "@/data/redesign/whoWeAre";

/** Tinted tile with big serif initials, or the person's photo when `photo` is set in whoWeAre.ts. */
export default function Portrait({ person }: { person: Person }) {
  return (
    <div className={`pimg${person.photo ? " has-img" : ""}`}>
      {person.photo ? (
        <Image src={person.photo} alt={person.name} fill sizes="(max-width: 700px) 50vw, 25vw" />
      ) : (
        <span aria-hidden="true">{person.initials}</span>
      )}
    </div>
  );
}
