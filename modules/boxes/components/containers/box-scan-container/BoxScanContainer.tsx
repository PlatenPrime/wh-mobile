import { SEARCH_DEBOUNCE_MS, useDebounce } from "@/hooks/useDebounce";
import { classifyApiError } from "@/lib/api/classify-api-error";
import { artsKeys } from "@/modules/arts/api/hooks/queryKeys";
import { useOneArtQuery } from "@/modules/arts/api/hooks/queries/useOneArtQuery";
import { getArtsByParams } from "@/modules/arts/api/services/queries/getArtsByParams";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";
import { useCameraPermission } from "@/modules/arts/hooks/use-camera-permission";
import { useCreateBoxMutation } from "@/modules/boxes/api/hooks/mutations/useCreateBoxMutation";
import { useUpdateBoxMutation } from "@/modules/boxes/api/hooks/mutations/useUpdateBoxMutation";
import type { BoxDto } from "@/modules/boxes/api/types/dto";
import { appendUniqueBarcode } from "@/modules/boxes/logic/append-unique-barcode";
import { appendUniqueQuant } from "@/modules/boxes/logic/append-unique-quant";
import { useBoxScanKeyboardOverlay } from "@/modules/boxes/hooks/use-box-scan-keyboard-overlay";
import { findBoxByArtikul } from "@/modules/boxes/logic/find-box-by-artikul";
import { findBoxByBarcode } from "@/modules/boxes/logic/find-box-by-barcode";
import type { IPallet } from "@/modules/pallets/api/types";
import { useCreatePosMutation } from "@/modules/poses/api/hooks/mutations/useCreatePosMutation";
import { useUpdatePosByIdMutation } from "@/modules/poses/api/hooks/mutations/useUpdatePosByIdMutation";
import { formatArtikulInput, isCompleteArtikul } from "@/utils/artikul-input";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BoxScanContainerView } from "./BoxScanContainerView";
import type { BoxScanSession } from "./box-scan-session";

const MIN_SEARCH_LENGTH = 3;

interface BoxScanContainerProps {
  pallet: IPallet;
  boxes: BoxDto[];
  isBoxesLoading: boolean;
}

function mutationErrorMessage(error: unknown, fallback: string): string {
  const classified = classifyApiError(error);
  return classified.message || fallback;
}

function defaultQuant(box: BoxDto): number | null {
  return box.quants.length === 1 ? box.quants[0] : null;
}

export function BoxScanContainer({
  pallet,
  boxes,
  isBoxesLoading,
}: BoxScanContainerProps) {
  const router = useRouter();
  const keyboardHeight = useBoxScanKeyboardOverlay();
  const { ensurePermission } = useCameraPermission();
  const [permissionMessage, setPermissionMessage] = useState<string | null>(
    null,
  );
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [session, setSession] = useState<BoxScanSession>({ status: "idle" });
  const [scanSessionId, setScanSessionId] = useState(0);
  const [artSearch, setArtSearch] = useState("");
  const [selectedQuant, setSelectedQuant] = useState<number | null>(null);
  const [boxesCount, setBoxesCount] = useState(1);
  const [sklad, setSklad] = useState("pogrebi");
  const [newQuantDraft, setNewQuantDraft] = useState("");
  const [createBoxQuantDraft, setCreateBoxQuantDraft] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const lastAutoResolvedRef = useRef<string | null>(null);

  const createBoxMutation = useCreateBoxMutation();
  const updateBoxMutation = useUpdateBoxMutation();
  const createPosMutation = useCreatePosMutation(pallet);
  const updatePosMutation = useUpdatePosByIdMutation();

  useEffect(() => {
    let isMounted = true;

    void ensurePermission().then((isGranted) => {
      if (!isMounted) {
        return;
      }
      if (!isGranted) {
        setPermissionMessage("Немає доступу до камери");
        setIsCameraReady(false);
        return;
      }
      setPermissionMessage(null);
      setIsCameraReady(true);
    });

    return () => {
      isMounted = false;
    };
  }, [ensurePermission]);

  const resetScanSession = useCallback(() => {
    setSession({ status: "idle" });
    setArtSearch("");
    setSelectedQuant(null);
    setBoxesCount(1);
    setSklad("pogrebi");
    setNewQuantDraft("");
    setCreateBoxQuantDraft("");
    setErrorMessage(null);
    lastAutoResolvedRef.current = null;
    setScanSessionId((current) => current + 1);
  }, []);

  const openReadySession = useCallback((barcode: string, box: BoxDto) => {
    setSession({ status: "ready", barcode, box });
    setSelectedQuant(defaultQuant(box));
    setNewQuantDraft("");
    setErrorMessage(null);
  }, []);

  const handleScan = useCallback(
    (raw: string) => {
      if (isBoxesLoading || session.status !== "idle") {
        return;
      }

      const barcode = normalizeBar(raw);
      if (barcode.length === 0) {
        return;
      }

      setStatusMessage(null);
      setErrorMessage(null);

      const matched = findBoxByBarcode(boxes, barcode);
      if (matched) {
        openReadySession(barcode, matched);
        return;
      }

      setSession({ status: "unknown", barcode });
      setArtSearch("");
    },
    [boxes, isBoxesLoading, openReadySession, session.status],
  );

  const selectedArtikul =
    session.status === "confirm-link" ||
    session.status === "create-box" ||
    session.status === "ready"
      ? session.status === "ready"
        ? session.box.artikul
        : session.artikul
      : isCompleteArtikul(artSearch)
        ? formatArtikulInput(artSearch)
        : undefined;

  const artQuery = useOneArtQuery(selectedArtikul);
  const artData = artQuery.data ?? undefined;

  const normalizedDraft = normalizeBar(artSearch);
  const debouncedSearch = useDebounce(normalizedDraft, SEARCH_DEBOUNCE_MS);
  const shouldSearchArts =
    session.status === "unknown" &&
    !isCompleteArtikul(artSearch) &&
    debouncedSearch.length >= MIN_SEARCH_LENGTH;

  const artsSearchQuery = useQuery({
    queryKey: [
      ...artsKeys.all,
      "box-scan-resolve",
      { search: debouncedSearch },
    ],
    queryFn: ({ signal }) =>
      getArtsByParams({
        page: 1,
        limit: 10,
        search: debouncedSearch,
        signal,
      }),
    enabled: shouldSearchArts,
  });

  const searchCandidates: ArtDto[] = shouldSearchArts
    ? (artsSearchQuery.data?.data ?? [])
    : [];
  const isSearchLoading = shouldSearchArts && artsSearchQuery.isFetching;
  const hasSearchSettled =
    shouldSearchArts &&
    !artsSearchQuery.isFetching &&
    artsSearchQuery.isFetched;
  const isSearchEmpty = hasSearchSettled && searchCandidates.length === 0;

  const applyArtikul = useCallback(
    (artikulValue: string) => {
      if (session.status !== "unknown") {
        return;
      }

      const artikul = formatArtikulInput(artikulValue);
      const existingBox = findBoxByArtikul(boxes, artikul);
      setArtSearch(artikul);
      setErrorMessage(null);

      if (existingBox) {
        setSession({
          status: "confirm-link",
          barcode: session.barcode,
          artikul,
          box: existingBox,
        });
        return;
      }

      setSession({
        status: "create-box",
        barcode: session.barcode,
        artikul,
      });
      setCreateBoxQuantDraft("");
    },
    [boxes, session],
  );

  useEffect(() => {
    if (!shouldSearchArts || artsSearchQuery.isFetching) {
      return;
    }
    if (searchCandidates.length !== 1) {
      return;
    }
    const only = searchCandidates[0];
    const formatted = formatArtikulInput(only.artikul);
    if (lastAutoResolvedRef.current === formatted) {
      return;
    }
    lastAutoResolvedRef.current = formatted;
    applyArtikul(formatted);
  }, [
    applyArtikul,
    artsSearchQuery.isFetching,
    searchCandidates,
    shouldSearchArts,
  ]);

  const handleArtSearchChange = (value: string) => {
    lastAutoResolvedRef.current = null;
    setArtSearch(value);
  };

  const handleSelectCandidate = (art: ArtDto) => {
    lastAutoResolvedRef.current = formatArtikulInput(art.artikul);
    applyArtikul(art.artikul);
  };

  const handleConfirmArtSearch = () => {
    if (!isCompleteArtikul(artSearch)) {
      return;
    }
    applyArtikul(artSearch);
  };

  const isMutatingBox =
    createBoxMutation.isPending || updateBoxMutation.isPending;
  const isMutatingPos =
    createPosMutation.isPending || updatePosMutation.isPending;

  const handleConfirmLink = async () => {
    if (session.status !== "confirm-link" || isMutatingBox) {
      return;
    }

    try {
      const nextBarcodes = appendUniqueBarcode(
        session.box.barcodes,
        session.barcode,
      );
      const updated = await updateBoxMutation.mutateAsync({
        id: session.box._id,
        data: { barcodes: nextBarcodes },
      });
      openReadySession(session.barcode, updated);
    } catch (error) {
      setErrorMessage(
        mutationErrorMessage(error, "Не вдалося додати штрихкод до коробки"),
      );
    }
  };

  const handleCreateBox = async () => {
    if (session.status !== "create-box" || isMutatingBox) {
      return;
    }

    const quant = Number.parseInt(createBoxQuantDraft, 10);
    if (!Number.isFinite(quant) || quant <= 0) {
      setErrorMessage("Вкажіть кількість товару в коробці");
      return;
    }

    try {
      const created = await createBoxMutation.mutateAsync({
        artikul: session.artikul,
        barcodes: [session.barcode],
        quants: [quant],
      });
      openReadySession(session.barcode, created);
    } catch (error) {
      setErrorMessage(
        mutationErrorMessage(error, "Не вдалося створити коробку"),
      );
    }
  };

  const handleAddQuant = async () => {
    if (session.status !== "ready" || isMutatingBox) {
      return;
    }

    const quant = Number.parseInt(newQuantDraft, 10);
    if (!Number.isFinite(quant) || quant <= 0) {
      setErrorMessage("Вкажіть додаткову кількість");
      return;
    }

    try {
      const nextQuants = appendUniqueQuant(session.box.quants, quant);
      const updated = await updateBoxMutation.mutateAsync({
        id: session.box._id,
        data: { quants: nextQuants },
      });
      setSession({ status: "ready", barcode: session.barcode, box: updated });
      setSelectedQuant(quant);
      setNewQuantDraft("");
      setErrorMessage(null);
    } catch (error) {
      setErrorMessage(
        mutationErrorMessage(error, "Не вдалося додати варіацію кількості"),
      );
    }
  };

  const existingPos = useMemo(() => {
    if (session.status !== "ready") {
      return undefined;
    }
    return (pallet.poses ?? []).find(
      (pos) => pos.artikul === session.box.artikul && pos.sklad === sklad,
    );
  }, [pallet.poses, session, sklad]);

  const canCreatePos =
    session.status === "ready" &&
    selectedQuant !== null &&
    selectedQuant > 0 &&
    boxesCount > 0 &&
    sklad.length > 0 &&
    !isMutatingPos &&
    !isMutatingBox;

  const handleCreatePos = async () => {
    if (!canCreatePos || session.status !== "ready" || selectedQuant === null) {
      return;
    }

    try {
      if (existingPos) {
        await updatePosMutation.mutateAsync({
          id: existingPos._id,
          data: {
            quant: existingPos.quant + selectedQuant,
            boxes: existingPos.boxes + boxesCount,
          },
        });
      } else {
        await createPosMutation.mutateAsync({
          palletId: pallet._id,
          rowId: pallet.row,
          artikul: session.box.artikul,
          nameukr: artData?.nameukr,
          quant: selectedQuant,
          boxes: boxesCount,
          sklad,
        });
      }

      setStatusMessage("Позицію додано. Можна сканувати наступну коробку.");
      resetScanSession();
    } catch (error) {
      setErrorMessage(
        mutationErrorMessage(error, "Не вдалося створити позицію"),
      );
    }
  };

  const handleBoxesCountChange = (value: string) => {
    if (value === "") {
      setBoxesCount(0);
      return;
    }
    const parsed = Number.parseInt(value, 10);
    if (!Number.isNaN(parsed)) {
      setBoxesCount(parsed);
    }
  };

  return (
    <BoxScanContainerView
      palletTitle={pallet.title}
      keyboardHeight={keyboardHeight}
      isCameraReady={isCameraReady}
      permissionMessage={permissionMessage}
      isBoxesLoading={isBoxesLoading}
      isScanningEnabled={
        isCameraReady && !isBoxesLoading && session.status === "idle"
      }
      scanSessionId={scanSessionId}
      session={session}
      artSearch={artSearch}
      artData={artData}
      isArtLoading={
        (Boolean(selectedArtikul) && artQuery.isPending) || isSearchLoading
      }
      searchCandidates={
        searchCandidates.length > 1 ? searchCandidates : undefined
      }
      isSearchEmpty={isSearchEmpty}
      selectedQuant={selectedQuant}
      boxesCount={boxesCount}
      sklad={sklad}
      newQuantDraft={newQuantDraft}
      createBoxQuantDraft={createBoxQuantDraft}
      existingPos={existingPos}
      statusMessage={statusMessage}
      errorMessage={errorMessage}
      isMutatingBox={isMutatingBox}
      isMutatingPos={isMutatingPos}
      canCreatePos={canCreatePos}
      onClose={() => router.back()}
      onScan={handleScan}
      onArtSearchChange={handleArtSearchChange}
      onSelectCandidate={handleSelectCandidate}
      onConfirmArtSearch={handleConfirmArtSearch}
      onConfirmLink={() => {
        void handleConfirmLink();
      }}
      onCreateBoxQuantChange={setCreateBoxQuantDraft}
      onCreateBox={() => {
        void handleCreateBox();
      }}
      onSelectQuant={setSelectedQuant}
      onNewQuantDraftChange={setNewQuantDraft}
      onAddQuant={() => {
        void handleAddQuant();
      }}
      onBoxesCountChange={handleBoxesCountChange}
      onSkladChange={setSklad}
      onCreatePos={() => {
        void handleCreatePos();
      }}
      onCancelSession={resetScanSession}
    />
  );
}
