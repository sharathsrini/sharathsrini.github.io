#!/usr/bin/env python3
"""Fetch a GitHub user's public contribution calendar and write it as JSON and as an SVG card.

Runs in GitHub Actions with the built-in GITHUB_TOKEN. Standard library only.
  python3 activity.py --login sharathsrini --json activity.json --svg activity.svg
  python3 activity.py --demo --svg demo.svg      # synthetic data, for local testing
  python3 activity.py --placeholder --svg x.svg  # empty card shown before the first run
"""
import argparse, datetime as dt, json, os, random, sys, urllib.request
from xml.sax.saxutils import escape

QUERY = """query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
totalContributions weeks{contributionDays{date contributionCount}}}}}}"""

FONT = "'Avenir Next',Avenir,'Nunito Sans','Segoe UI',system-ui,-apple-system,sans-serif"
MONO = "'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace"
BG, FG, MUTE, EMPTY = "#0b0e13", "#e9edf3", "#8a93a3", "#161c26"
RAMP = ["#1b3466", "#2550a8", "#4c86ff", "#a9c6ff"]


def fetch(login, token):
    body = json.dumps({"query": QUERY, "variables": {"login": login}}).encode()
    req = urllib.request.Request("https://api.github.com/graphql", data=body, headers={
        "Authorization": "bearer " + token, "Content-Type": "application/json",
        "User-Agent": "activity-card"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)
    if data.get("errors"):
        sys.exit("GraphQL error: " + json.dumps(data["errors"])[:400])
    cal = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    days = [{"date": d["date"], "count": d["contributionCount"]}
            for w in cal["weeks"] for d in w["contributionDays"]]
    return days


def demo_days():
    rnd = random.Random(7)
    end = dt.date.today()
    start = end - dt.timedelta(days=364 + (end.weekday() + 1) % 7)
    out, d = [], start
    while d <= end:
        busy = rnd.random() < (0.55 if d.weekday() < 5 else 0.25)
        out.append({"date": d.isoformat(), "count": rnd.choice([1, 2, 3, 5, 8, 13]) if busy else 0})
        d += dt.timedelta(days=1)
    return out


def summarise(days):
    total = sum(d["count"] for d in days)
    longest = run = 0
    for d in days:
        run = run + 1 if d["count"] else 0
        longest = max(longest, run)
    current = 0
    for i, d in enumerate(reversed(days)):
        if d["count"]:
            current += 1
        elif i == 0:
            continue  # today may not have activity yet
        else:
            break
    active = sum(1 for d in days if d["count"])
    return {"total": total, "longest_streak": longest, "current_streak": current, "active_days": active}


def level(c, cuts):
    if c == 0:
        return -1
    for i, cut in enumerate(cuts):
        if c <= cut:
            return i
    return len(RAMP) - 1


def svg_card(days, stats, placeholder=False):
    cell, gap, left, top = 11, 3, 28, 92
    weeks = []
    for d in days:
        wd = (dt.date.fromisoformat(d["date"]).weekday() + 1) % 7  # Sunday = 0
        if not weeks or wd == 0:
            weeks.append([None] * 7)
        weeks[-1][wd] = d
    nonzero = sorted(d["count"] for d in days if d["count"])
    cuts = [nonzero[int(len(nonzero) * q)] for q in (0.25, 0.5, 0.75)] if nonzero else [1, 2, 3]
    width = max(left + len(weeks) * (cell + gap) + 24, 820)
    height = top + 7 * (cell + gap) + 44
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="GitHub activity over the last year">',
         f'<rect width="{width}" height="{height}" rx="14" fill="{BG}"/>',
         f'<text x="{left}" y="38" fill="{FG}" font-family="{FONT}" font-size="19" font-weight="700">GitHub activity</text>']
    if placeholder:
        p.append(f'<text x="{left}" y="62" fill="{MUTE}" font-family="{FONT}" font-size="13">The chart appears after the first daily update.</text>')
    else:
        facts = [(f'{stats["total"]:,}', "contributions in the last year"),
                 (str(stats["active_days"]), "active days"),
                 (str(stats["longest_streak"]), "longest streak, days")]
        x = left
        for num, lab in facts:
            p.append(f'<text x="{x}" y="66" font-family="{FONT}"><tspan fill="{FG}" font-size="15" font-weight="700">{escape(num)}</tspan><tspan fill="{MUTE}" font-size="12.5" dx="6">{escape(lab)}</tspan></text>')
            x += 70 + 7.2 * len(lab)
    last_month = None
    for i, w in enumerate(weeks):
        first = next((d for d in w if d), None)
        if first:
            m = dt.date.fromisoformat(first["date"]).strftime("%b")
            if m != last_month and i < len(weeks) - 2:
                p.append(f'<text x="{left + i * (cell + gap)}" y="{top - 8}" fill="{MUTE}" font-family="{MONO}" font-size="10">{m}</text>')
                last_month = m
        for wd, d in enumerate(w):
            if d is None:
                continue
            lv = -1 if placeholder else level(d["count"], cuts)
            fill = EMPTY if lv < 0 else RAMP[lv]
            title = f'{d["count"]} on {d["date"]}'
            p.append(f'<rect x="{left + i * (cell + gap)}" y="{top + wd * (cell + gap)}" width="{cell}" height="{cell}" rx="2.5" fill="{fill}"><title>{title}</title></rect>')
    ly = top + 7 * (cell + gap) + 22
    p.append(f'<text x="{left}" y="{ly}" fill="{MUTE}" font-family="{MONO}" font-size="10">Public contributions · updated daily</text>')
    lx = width - 24 - 5 * (cell + gap) - 64
    p.append(f'<text x="{lx}" y="{ly}" fill="{MUTE}" font-family="{MONO}" font-size="10">less</text>')
    for k, col in enumerate([EMPTY] + RAMP):
        p.append(f'<rect x="{lx + 30 + k * (cell + gap)}" y="{ly - 9}" width="{cell}" height="{cell}" rx="2.5" fill="{col}"/>')
    p.append(f'<text x="{lx + 30 + 5 * (cell + gap) + 4}" y="{ly}" fill="{MUTE}" font-family="{MONO}" font-size="10">more</text>')
    p.append("</svg>")
    return "\n".join(p) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--login", default=os.environ.get("GITHUB_LOGIN", "sharathsrini"))
    ap.add_argument("--json")
    ap.add_argument("--svg")
    ap.add_argument("--demo", action="store_true")
    ap.add_argument("--placeholder", action="store_true")
    a = ap.parse_args()
    if a.placeholder:
        days = demo_days()
    elif a.demo:
        days = demo_days()
    else:
        token = os.environ.get("GITHUB_TOKEN")
        if not token:
            sys.exit("GITHUB_TOKEN is not set")
        days = fetch(a.login, token)
    stats = summarise(days)
    if a.json:
        with open(a.json, "w") as f:
            json.dump({"login": a.login, "updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
                       **stats, "days": days}, f, separators=(",", ":"))
    if a.svg:
        with open(a.svg, "w") as f:
            f.write(svg_card(days, stats, placeholder=a.placeholder))
    print(json.dumps(stats))


if __name__ == "__main__":
    main()
