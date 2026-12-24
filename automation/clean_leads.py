"""Clean the weekly lead export. Run: python automation/clean_leads.py"""
import csv, json, os, re, sys, urllib.request
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "data" / "leads.csv"
OUT = ROOT / "output"

PERSONAL = {"gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "outlook.com", "hotmail.com", "live.com"}
TEST_DOMAINS = {"test.com", "example.com"}
COUNTRIES = {
    "in": "India", "ind": "India", "india": "India",
    "au": "Australia", "aus": "Australia", "australia": "Australia",
    "sg": "Singapore", "singapore": "Singapore",
    "my": "Malaysia", "malaysia": "Malaysia",
    "jp": "Japan", "japan": "Japan",
    "id": "Indonesia", "indonesia": "Indonesia",
}
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[a-z]{2,}$")


def removal_reason(row):
    email = row["email"]
    if not EMAIL_RE.match(email):
        return "Invalid email"
    local, domain = email.split("@")
    if domain in TEST_DOMAINS or local == "test" or re.search(r"\btest\b", row["full_name"], re.I):
        return "Test entry"
    if domain in PERSONAL:
        return "Personal email"
    return None


def clean(row):
    row = {k: (v or "").strip() for k, v in row.items()}
    row["email"] = row["email"].lower()
    row["full_name"] = " ".join(row["full_name"].split()).title()
    key = row["country"].lower().rstrip(".")
    row["country"] = COUNTRIES.get(key, row["country"] or "Unknown")
    row["utm_source"] = row["utm_source"].lower() or "unknown"
    return row


def write_csv(path, rows, fields):
    with path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)


def main():
    with SOURCE.open(newline="", encoding="utf-8-sig") as f:
        rows = [clean(r) for r in csv.DictReader(f)]
    if not rows:
        sys.exit("No rows found in " + str(SOURCE))
    fields = list(rows[0])
    rows.sort(key=lambda r: r["submitted_at"])  # so the earliest entry wins

    kept, removed, seen = [], [], set()
    for row in rows:
        reason = removal_reason(row)
        if not reason and row["email"] in seen:
            reason = "Duplicate"
        if reason:
            removed.append({**row, "reason": reason})
        else:
            seen.add(row["email"])
            kept.append(row)

    OUT.mkdir(exist_ok=True)
    write_csv(OUT / "leads_clean.csv", kept, fields)
    write_csv(OUT / "leads_removed.csv", removed, fields + ["reason"])

    def block(title, counts):
        return [title] + [f"  - {name}: {n}" for name, n in counts.most_common()] + [""]

    first, last = rows[0]["submitted_at"][:10], rows[-1]["submitted_at"][:10]
    lines = [
        f"Subject: Weekly leads summary ({first} to {last})", "",
        "Hi Sales team,", "",
        "Here is this week's lead summary.", "",
        f"Total submissions: {len(rows)}",
        f"Clean leads: {len(kept)}",
        f"Removed: {len(removed)}", "",
        *block("Why they were removed:", Counter(r["reason"] for r in removed)),
        *block("Leads by country:", Counter(r["country"] for r in kept)),
        *block("Leads by source:", Counter(r["utm_source"] for r in kept)),
        "The clean list is attached (leads_clean.csv).", "",
        "Thanks",
    ]
    message = "\n".join(lines)
    (OUT / "summary.txt").write_text(message + "\n", encoding="utf-8")
    print(message)

    webhook = os.getenv("SLACK_WEBHOOK_URL")
    if webhook:
        body = json.dumps({"text": message}).encode()
        request = urllib.request.Request(webhook, body, {"Content-Type": "application/json"})
        urllib.request.urlopen(request, timeout=20)
        print("\nSent to Slack.")


if __name__ == "__main__":
    main()
