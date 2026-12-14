import Link from "next/link";
import type { Game } from "@/types";
import { getTeam } from "@/lib/data";
import { gameScore } from "@/lib/stats";
import { fmtDate, fmtTime } from "@/lib/format";
import { CompBadge, TeamBadge } from "./ui";

export default function GameRow({ game }: { game: Game }) {
  const opp = getTeam(game.opponent)!;
  const score = gameScore(game);
  const win = score ? score.unicaja > score.opponent : null;
  const content = (
    <div className="flex items-center gap-3 py-3">
      <TeamBadge shortName={opp.shortName} />
      <div className="min-w-0 flex-1">
        <div className="truncate font-medium">
          <span className="text-muted">{game.home ? "vs" : "en"}</span> {opp.name}
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
          <CompBadge id={game.competition} />
          <span className="truncate">{game.round}</span>
        </div>
      </div>
      <div className="text-right text-sm">
        {score ? (
          <>
            <span className={`mr-1 rounded px-1.5 py-0.5 text-xs font-bold ${win ? "bg-uni-green text-black" : "bg-red-600 text-white"}`}>
              {win ? "V" : "D"}
            </span>
            <span className="font-semibold tabular-nums">
              {score.unicaja}-{score.opponent}
            </span>
          </>
        ) : (
          <span className="font-semibold">{fmtTime(game.date)}</span>
        )}
        <div className="text-xs text-muted">{fmtDate(game.date)}</div>
      </div>
    </div>
  );
  return score ? (
    <Link href={`/partidos/${game.id}`} className="block border-b border-line last:border-0">
      {content}
    </Link>
  ) : (
    <div className="border-b border-line last:border-0">{content}</div>
  );
}
