import { describe, expect, it } from "vitest";
import { resolveTaskStatusPresentation } from "./task-status-presentation";

describe("execution-backed task status", () => {
  it.each([
    ["todo", "To do"],
    ["in_review", "In review"],
    ["blocked", "Blocked"],
    ["monitoring", "Monitoring"],
    ["in_progress", "In progress"],
  ])("uses server presentation %s for a task whose lifecycle is in_progress", (displayStatus, label) => {
    expect(resolveTaskStatusPresentation({ status: "in_progress", displayStatus })).toEqual({
      glyphStatus: displayStatus, label, ariaLabel: label,
    });
  });

  it("keeps external conversation waits idle after projection", () => {
    expect(resolveTaskStatusPresentation({ status: "in_progress", displayStatus: "in_review", externalConversationState: "waiting" }))
      .toEqual({ glyphStatus: "idle", label: "Idle", ariaLabel: "Idle" });
  });

  it.each(["done", "cancelled", "blocked", "in_review", "todo"])("preserves an optimistic %s transition over a stale display status", (status) => {
    expect(resolveTaskStatusPresentation({ status, displayStatus: "in_progress" }).glyphStatus).toBe(status);
  });

  it("preserves status when the server did not send a projection", () => {
    expect(resolveTaskStatusPresentation({ status: "in_progress" }).label).toBe("In progress");
    expect(resolveTaskStatusPresentation({ status: "done" }).label).toBe("Done");
  });

  it.each([
    [1, 0, "Blocked · 1 blocker needs attention"],
    [2, 0, "Blocked · 2 blockers need attention"],
    [1, 1, "Blocked · 1 blocker needs attention; 1 covered by active work"],
    [2, 1, "Blocked · 2 blockers need attention; 1 covered by active work"],
  ])("uses the right plural for %i blockers with %i covered", (attention, covered, ariaLabel) => {
    expect(resolveTaskStatusPresentation({
      status: "blocked",
      blockerAttention: {
        state: "needs_attention", reason: "attention_required",
        unresolvedBlockerCount: attention + covered, coveredBlockerCount: covered,
        stalledBlockerCount: 0, attentionBlockerCount: attention,
        sampleBlockerIdentifier: null, sampleStalledBlockerIdentifier: null,
      },
    }).ariaLabel).toBe(ariaLabel);
  });
});
