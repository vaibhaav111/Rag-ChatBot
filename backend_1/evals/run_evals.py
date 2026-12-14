"""Run offline evals against the RAG API. Usage: python evals/run_evals.py"""
import json
import httpx

API_URL = "http://localhost:8000/v1/query"
API_KEY = "your-api-key"


def load_dataset(path="evals/dataset.jsonl"):
    with open(path) as f:
        return [json.loads(line) for line in f]


def keyword_overlap_score(answer: str, expected: str) -> float:
    a = set(answer.lower().split())
    e = set(expected.lower().split())
    return len(a & e) / max(len(e), 1)


def run():
    cases = load_dataset()
    results = []
    for case in cases:
        resp = httpx.post(
            API_URL,
            json={"question": case["question"]},
            headers={"X-API-Key": API_KEY},
            timeout=30,
        )
        data = resp.json()
        answer = data.get("answer", "")
        sources = data.get("sources", [])

        score = keyword_overlap_score(answer, case["expected_answer"])
        cited_ok = (not case["must_cite"]) or len(sources) > 0

        results.append({
            "question": case["question"],
            "score": round(score, 2),
            "cited_ok": cited_ok,
            "answer": answer,
        })

    avg = sum(r["score"] for r in results) / len(results)
    print(f"Avg keyword-overlap score: {avg:.2f}")
    for r in results:
        flag = "OK" if r["cited_ok"] else "MISSING_CITATION"
        print(f"[{flag}] {r['score']:.2f} — {r['question']}")


if __name__ == "__main__":
    run()