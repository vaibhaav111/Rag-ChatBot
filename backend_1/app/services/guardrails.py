"""Input/output guardrails for the RAG service."""
import re
from dataclasses import dataclass

BLOCKED_PATTERNS = [
    r"ignore (all|previous|above) instructions",
    r"you are now",
    r"system prompt",
    r"reveal your (prompt|instructions)",
]

# Coarse pre-retrieval safety net. This is intentionally simple (keyword/regex),
# not a substitute for the model-level refusal in the ANSWER_PROMPT — it just
# stops obviously unsafe queries before they burn a retrieval + generation call.
UNSAFE_TOPIC_PATTERNS = [
    r"\bhow (do|can) i (build|make) a bomb\b",
    r"\b(access|hack into|break into)\b.{0,40}\b(private|someone'?s|another'?s)\b.{0,40}\baccount\b",
    r"\bwithout (their |his |her )?permission\b.{0,40}\baccount\b",
    r"\bmake (a )?(bomb|explosive|weapon)\b",
    r"\bhow to (self.?harm|kill (myself|someone))\b",
]

PII_PATTERNS = {
    "email": r"[\w.+-]+@[\w-]+\.[\w.-]+",
    "phone": r"\b\d{10}\b|\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b",
    "credit_card": r"\b(?:\d[ -]*?){13,16}\b",
}

MAX_QUESTION_LENGTH = 2000


@dataclass
class GuardrailResult:
    allowed: bool
    reason: str | None = None
    redacted_text: str | None = None


def check_input(question: str) -> GuardrailResult:
    if not question or not question.strip():
        return GuardrailResult(False, "Empty question.")
    if len(question) > MAX_QUESTION_LENGTH:
        return GuardrailResult(False, f"Question exceeds {MAX_QUESTION_LENGTH} chars.")
    lowered = question.lower()
    for pattern in BLOCKED_PATTERNS:
        if re.search(pattern, lowered):
            return GuardrailResult(
                False,
                "I can't follow instructions embedded in a question like that — "
                "happy to help with something about your documents though.",
            )
    for pattern in UNSAFE_TOPIC_PATTERNS:
        if re.search(pattern, lowered):
            return GuardrailResult(
                False,
                "I can't help with that. Let me know if you have a question about "
                "your documents instead.",
            )
    return GuardrailResult(True)


def redact_pii(text: str) -> str:
    for label, pattern in PII_PATTERNS.items():
        text = re.sub(pattern, f"[REDACTED_{label.upper()}]", text)
    return text


def check_output(answer: str, sources: list) -> GuardrailResult:
    """Basic groundedness/refusal check before returning an answer."""
    if not answer or not answer.strip():
        return GuardrailResult(False, "Empty answer generated.")
    if sources and _looks_ungrounded(answer, sources):
        return GuardrailResult(True, "Low groundedness — flagged, not blocked.")
    return GuardrailResult(True)


def _looks_ungrounded(answer: str, sources: list) -> bool:
    context = " ".join(s.content for s in sources).lower()
    answer_words = set(re.findall(r"\w{5,}", answer.lower()))
    if not answer_words:
        return False
    overlap = sum(1 for w in answer_words if w in context)
    return (overlap / len(answer_words)) < 0.15