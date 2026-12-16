import { asksKeys } from "@/modules/asks/api/hooks/queryKeys";
import type {
  AskDto,
  GetAsksByDateResponse,
} from "@/modules/asks/api/types/dto";
import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import {
  applyOptimisticAskStatus,
  restoreOptimisticAskStatus,
} from "./optimistic-ask-status";

function makeAsk(
  overrides: Partial<AskDto> & Pick<AskDto, "_id" | "status">,
): AskDto {
  return {
    artikul: "1234-5678",
    asker: "u1",
    askerData: { _id: "u1", fullname: "Test", telegram: "", photo: "" },
    events: [],
    createdAt: "2026-01-01",
    updatedAt: "2026-01-01",
    ...overrides,
  };
}

describe("optimistic ask status cache", () => {
  it("patches detail and by-date list, then rolls back both on restore", async () => {
    const queryClient = new QueryClient();
    const askId = "ask-1";
    const detail = makeAsk({ _id: askId, status: "processing" });
    const list: GetAsksByDateResponse = {
      data: [detail, makeAsk({ _id: "ask-2", status: "new" })],
      date: "2026-01-01",
      count: 2,
      newCount: 1,
      processingCount: 1,
      completedCount: 0,
      rejectedCount: 0,
    };

    queryClient.setQueryData(asksKeys.detail(askId), detail);
    queryClient.setQueryData(asksKeys.byDate("2026-01-01"), list);

    const snapshot = await applyOptimisticAskStatus(
      queryClient,
      askId,
      "completed",
    );

    expect(
      queryClient.getQueryData<AskDto>(asksKeys.detail(askId))?.status,
    ).toBe("completed");
    const patched = queryClient.getQueryData<GetAsksByDateResponse>(
      asksKeys.byDate("2026-01-01"),
    );
    expect(patched?.data.find((a) => a._id === askId)?.status).toBe(
      "completed",
    );
    expect(patched?.completedCount).toBe(1);
    expect(patched?.processingCount).toBe(0);

    restoreOptimisticAskStatus(queryClient, askId, snapshot);

    expect(
      queryClient.getQueryData<AskDto>(asksKeys.detail(askId))?.status,
    ).toBe("processing");
    const restored = queryClient.getQueryData<GetAsksByDateResponse>(
      asksKeys.byDate("2026-01-01"),
    );
    expect(restored?.data.find((a) => a._id === askId)?.status).toBe(
      "processing",
    );
    expect(restored?.processingCount).toBe(1);
    expect(restored?.completedCount).toBe(0);
  });
});
