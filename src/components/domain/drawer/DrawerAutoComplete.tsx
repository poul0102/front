import AutoCompleteList from "@/components/common/AutoCompleteList";
import { useMedicineAutoComplete } from "@/hooks/useMedicineAutoComplete";

type Props = {
    keyword: string;
    onSelect: (value: string) => void;
};

export default function DrawerAutoComplete({ keyword, onSelect }: Props) {
    // TODO: useDrawerAutoComplete로 변경
    const { data, isLoading } = useMedicineAutoComplete(keyword);

    if (!keyword) return null;

    return (
        <AutoCompleteList
            items={data ?? []}
            isLoading={isLoading}
            onSelect={onSelect}
        />
    );
}
