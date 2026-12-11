import {
  siCodeigniter, siDocker, siFfmpeg, siFirebase, siFlutter, siJavascript, siLaravel, siMongodb, siMysql,
  siNextdotjs, siNodedotjs, siPhp, siPostgresql, siPython, siReact, siRedis,
  siStripe, siTailwindcss, siTypescript, siVuedotjs, siWordpress,
} from "simple-icons";

const ICONS: [RegExp, { path: string }][] = [
  [/next/i, siNextdotjs], [/node/i, siNodedotjs], [/postgres/i, siPostgresql],
  [/react/i, siReact], [/vue/i, siVuedotjs], [/flutter/i, siFlutter],
  [/mongo/i, siMongodb], [/mysql/i, siMysql], [/typescript/i, siTypescript],
  [/javascript/i, siJavascript], [/laravel/i, siLaravel], [/php/i, siPhp],
  [/redis/i, siRedis], [/docker/i, siDocker], [/stripe/i, siStripe],
  [/firebase/i, siFirebase], [/wordpress/i, siWordpress], [/python/i, siPython],
  [/tailwind/i, siTailwindcss], [/codeigniter/i, siCodeigniter], [/ffmpeg/i, siFfmpeg],
];

export default function TechTag({ name }: { name: string }) {
  const icon = ICONS.find(([re]) => re.test(name))?.[1];
  return (
    <span className="cs-tech">
      {icon ? (
        <svg className="cs-tech-ico" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="cs-tech-dot" aria-hidden="true" />
      )}
      <span className="cs-tech-name">{name}</span>
    </span>
  );
}
