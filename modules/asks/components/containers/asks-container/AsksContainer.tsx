import type {
  GetAsksByArtikulResponse,
  GetAsksByDateResponse,
} from "@/modules/asks/api/types/dto";
import { AsksHeaderActions } from "@/modules/asks/components/actions/asks-header-actions";
import type { AskStatusFilter } from "@/modules/asks/components/fetchers/asks-fetcher/AsksFetcher";
import { addDays, subDays } from "@/modules/asks/utils/format-date";
import { AsksContainerView } from "./AsksContainerView";

type AsksListData = GetAsksByDateResponse | GetAsksByArtikulResponse;

interface AsksContainerProps {
  data: AsksListData;
  mode: "by-date" | "by-artikul";
  isFetching: boolean;
  selectedDate: Date;
  setSelectedDate: React.Dispatch<React.SetStateAction<Date>>;
  statusFilter: AskStatusFilter;
  onStatusFilterChange: (filter: AskStatusFilter) => void;
  artikulFilter: string;
  onArtikulFilterChange: (value: string) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function AsksContainer({
  data,
  mode,
  isFetching,
  selectedDate,
  setSelectedDate,
  statusFilter,
  onStatusFilterChange,
  artikulFilter,
  onArtikulFilterChange,
  refreshing,
  onRefresh,
}: AsksContainerProps) {
  const handlePreviousDay = () => {
    setSelectedDate((prev) => subDays(prev, 1));
  };

  const handleNextDay = () => {
    setSelectedDate((prev) => addDays(prev, 1));
  };

  return (
    <>
      <AsksHeaderActions />
      <AsksContainerView
        selectedDate={selectedDate}
        data={data}
        mode={mode}
        isFetching={isFetching}
        onPreviousDay={handlePreviousDay}
        onNextDay={handleNextDay}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
        artikulFilter={artikulFilter}
        onArtikulFilterChange={onArtikulFilterChange}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    </>
  );
}
