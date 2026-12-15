import { getCompetition, getTeam, standings } from "@/lib/data";
import { diff } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { LinkItem, List, ListItem } from "@/components/ios";
import { Screen, SectionTitle, TeamLogo } from "@/components/ui";

export const metadata = { title: "Clasificación", description: "Clasificación de la Liga Endesa con la posición del Unicaja y las zonas de playoff y descenso." };

const ZONE_BAR = { green: "bg-uni-green", purple: "bg-uni-purple", red: "bg-[#ff453a]" };

export default function ClasificacionPage() {
  return (
    <Screen title="Clasificación" back={{ href: "/mas/", label: "Más" }}>
      {standings.map((s) => {
        const comp = getCompetition(s.competition);
        return (
          <div key={s.competition}>
            <SectionTitle>
              {comp.name} · {s.name}
            </SectionTitle>
            <div className="mx-8 mb-2 flex justify-end gap-0 text-[11px] font-semibold text-muted">
              <span className="w-12 text-center">G-P</span>
              <span className="w-12 text-center"><StatLabel id="dif" /></span>
            </div>
            <List strong inset className="!my-0">
              {s.rows.map((r, i) => {
                const pos = i + 1;
                const zone = s.zones.find((z) => pos >= z.from && pos <= z.to);
                const team = getTeam(r.team);
                const me = r.team === "unicaja";
                const d = diff(r);
                const props = {
                  media: (
                    <span className="flex items-center gap-2.5">
                      <span className={`h-7 w-1 rounded-full ${zone ? ZONE_BAR[zone.color] : "bg-transparent"}`} />
                      <span className="w-5 text-right text-sm text-muted tabular-nums">{pos}</span>
                      <TeamLogo team={team} size={28} />
                    </span>
                  ),
                  title: <span className={me ? "font-bold text-uni-green" : ""}>{team?.name ?? r.team}</span>,
                  after: (
                    <span className="flex tabular-nums">
                      <span className={`w-12 text-center ${me ? "font-bold text-white" : "text-white"}`}>
                        {r.won}-{r.lost}
                      </span>
                      <span className={`w-12 text-center ${d > 0 ? "text-uni-green" : d < 0 ? "text-[#ff6961]" : ""}`}>
                        {d > 0 ? `+${d}` : d}
                      </span>
                    </span>
                  ),
                };
                return me ? <ListItem key={r.team} {...props} /> : <LinkItem key={r.team} href={`/rivales/${r.team}/`} {...props} />;
              })}
            </List>
            <div className="mx-8 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              {s.zones.map((z) => (
                <span key={z.label} className="flex items-center gap-1.5">
                  <span className={`h-3 w-1 rounded-full ${ZONE_BAR[z.color]}`} /> {z.label}
                </span>
              ))}
              <span>G-P: ganados y perdidos</span>
            </div>
            <p className="mx-8 mt-3 text-[13px] leading-snug text-muted">{comp.description}</p>
          </div>
        );
      })}
    </Screen>
  );
}
