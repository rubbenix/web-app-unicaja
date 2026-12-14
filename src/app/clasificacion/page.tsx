import Link from "next/link";
import { getCompetition, getTeam, standings } from "@/lib/data";
import { diff } from "@/lib/stats";
import StatLabel from "@/components/StatLabel";
import { Card, PageTitle, SectionTitle } from "@/components/ui";

const ZONE_BORDER = { green: "border-l-uni-green", purple: "border-l-uni-purple", red: "border-l-red-500" };
const ZONE_DOT = { green: "bg-uni-green", purple: "bg-uni-purple", red: "bg-red-500" };

export default function ClasificacionPage() {
  return (
    <>
      <PageTitle>Clasificación</PageTitle>
      {standings.map((s) => {
        const comp = getCompetition(s.competition);
        return (
          <div key={s.competition} className="mb-8">
            <SectionTitle>{comp.name} · {s.name}</SectionTitle>
            <Card className="p-0">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Equipo</th>
                      <th><StatLabel id="pj" /></th>
                      <th>G</th>
                      <th>P</th>
                      <th>PF</th>
                      <th>PC</th>
                      <th><StatLabel id="dif" /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.rows.map((r, i) => {
                      const pos = i + 1;
                      const zone = s.zones.find((z) => pos >= z.from && pos <= z.to);
                      const team = getTeam(r.team)!;
                      const me = r.team === "unicaja";
                      return (
                        <tr key={r.team} className={me ? "font-bold text-uni-green" : ""}>
                          <td className={`border-l-4 ${zone ? ZONE_BORDER[zone.color] : "border-l-transparent"}`}>
                            <span className="inline-block w-5 text-muted">{pos}</span>
                            {me ? team.name : <Link href={`/rivales/${team.slug}`}>{team.name}</Link>}
                          </td>
                          <td>{r.played}</td>
                          <td>{r.won}</td>
                          <td>{r.lost}</td>
                          <td>{r.pointsFor}</td>
                          <td>{r.pointsAgainst}</td>
                          <td>{diff(r) > 0 ? `+${diff(r)}` : diff(r)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
              {s.zones.map((z) => (
                <span key={z.label} className="flex items-center gap-1">
                  <span className={`size-2 rounded-full ${ZONE_DOT[z.color]}`} /> {z.label}
                </span>
              ))}
              <span>G: ganados · P: perdidos · PF/PC: puntos a favor / en contra</span>
            </div>
            <p className="mt-2 text-xs text-muted">{comp.description}</p>
          </div>
        );
      })}
    </>
  );
}
