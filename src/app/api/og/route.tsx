import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const score = searchParams.get("s");
  const total = searchParams.get("t") ?? "15";
  const results = searchParams.get("r") ?? "";

  const hasScore = score !== null;

  // ── Generic promo card (no score) ───────────────────────────────────────
  if (!hasScore) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#FAF9F5",
            fontFamily: "monospace",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 1000,
              borderRadius: 20,
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
            }}
          >
            {/* Title bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: "#2B2B2B",
                padding: "16px 24px",
              }}
            >
              <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#FF5F57" }} />
              <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#FEBC2E" }} />
              <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#28C840" }} />
              <div style={{ flex: 1, textAlign: "center", color: "#8A8A8A", fontSize: 16 }}>claude</div>
            </div>
            {/* Body */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                backgroundColor: "#2B2B2B",
                padding: "60px 40px",
                gap: 20,
                borderTop: "1px solid #3D3D3D",
              }}
            >
              <div style={{ display: "flex", fontSize: 48, fontWeight: 800, color: "#E8E6E1" }}>
                Do you know your
              </div>
              <div style={{ display: "flex", fontSize: 48, fontWeight: 800, color: "#C96442" }}>
                spinner verbs?
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                <div style={{ display: "flex", fontSize: 28, color: "#C96442" }}>Pondering</div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#C96442", opacity: 0.4 }} />
                  <div style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#C96442", opacity: 0.7 }} />
                  <div style={{ width: 8, height: 8, borderRadius: 99, backgroundColor: "#C96442", opacity: 1 }} />
                </div>
              </div>
              <div style={{ display: "flex", fontSize: 22, color: "#8A8A8A", marginTop: 8 }}>
                187 verbs. Some are real. Some are fake.
              </div>
            </div>
          </div>
        </div>
      ),
      { width: 1200, height: 630 }
    );
  }

  // ── Score card ──────────────────────────────────────────────────────────
  const s = parseInt(score);
  const PERCENTILE_MAP: Record<number, number> = {
    15: 1, 14: 3, 13: 7, 12: 12, 11: 22, 10: 35, 9: 50,
    8: 63, 7: 75, 6: 84, 5: 91, 4: 95, 3: 98, 2: 99, 1: 99, 0: 99,
  };
  const percentile = PERCENTILE_MAP[s] ?? 99;

  const remark =
    percentile <= 1
      ? "You wrote the spinner verbs, didn't you?"
      : percentile <= 3
        ? "Anthropic is Pondering your application"
        : percentile <= 7
          ? "Senior Verb Engineer, Anthropic"
          : percentile <= 15
            ? "You'd pass the Anthropic intern vibe check"
            : percentile <= 35
              ? "Claude is Discombobulating at your score"
              : percentile <= 55
                ? "Tell me you use Cursor without telling me"
                : percentile <= 80
                  ? "Have you... ever opened a terminal?"
                  : "Claude is Hullaballooing in disappointment";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FAF9F5",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 1000,
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#2B2B2B",
              padding: "16px 24px",
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#FF5F57" }} />
            <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#FEBC2E" }} />
            <div style={{ width: 16, height: 16, borderRadius: 99, backgroundColor: "#28C840" }} />
            <div style={{ flex: 1, textAlign: "center", color: "#8A8A8A", fontSize: 16 }}>claude</div>
          </div>

          {/* Terminal body */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              backgroundColor: "#2B2B2B",
              padding: "40px 40px 48px",
              gap: 20,
              borderTop: "1px solid #3D3D3D",
            }}
          >
            {/* Title */}
            <div style={{ display: "flex", fontSize: 24, color: "#8A8A8A" }}>
              Do you know your spinner verbs?
            </div>

            {/* Score */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 96,
                  fontWeight: 800,
                  color: "#E8E6E1",
                  letterSpacing: -2,
                }}
              >
                {score}
                <span style={{ color: "#8A8A8A" }}>/{total}</span>
              </div>
              <div style={{ display: "flex", fontSize: 22, color: "#8A8A8A" }}>
                Better than {100 - percentile}% of players
              </div>
            </div>

            {/* Emoji grid */}
            {results && (
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {results.split("").map((r, i) => (
                  <div
                    key={i}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      backgroundColor: r === "1" ? "#28C840" : "#FF5F57",
                      opacity: 0.9,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Remark */}
            <div style={{ fontSize: 28, color: "#C96442", display: "flex" }}>
              {remark}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
