import type { Game } from "@/types";
import { getTeam } from "@/lib/data";
import { gameScore } from "@/lib/stats";
import { fmtDate, fmtTime } from "@/lib/format";
import { LinkItem, ListItem } from "./ios";
import { CompBadge, ResultPill, TeamLogo } from "./ui";

/** Fila de partido para usar dentro de <List strong inset>. */
export default function GameRow({ game }: { game: Game }) {
  const opp = getTeam(game.opponent);
  const score = gameScore(game);
  const win = score ? score.unicaja > score.opponent : null;
  const props = {
    media: <TeamLogo team={opp} size={34} />,
    header: fmtDate(game.date),
    title: (
      <span>
        <span className="text-muted">{game.home ? "vs " : "en "}</span>
        {opp?.name ?? game.opponent}
      </span>
    ),
    footer: (
      <span className="flex items-center gap-1.5">
        <CompBadge id={game.competition} /> {game.round}
      </span>
    ),
    after: score ? (
      <span className="flex items-center gap-2 text-white">
        <span className="text-[17px] font-semibold tabular-nums">
          {score.unicaja}-{score.opponent}
        </span>
        <ResultPill win={!!win} />
      </span>
    ) : (
      <span className="text-[17px] font-semibold text-white">{fmtTime(game.date)}</span>
    ),
  };
  return score && game.boxScore ? <LinkItem href={`/partidos/${game.id}/`} {...props} /> : <ListItem {...props} />;
}
