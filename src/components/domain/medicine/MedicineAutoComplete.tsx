import AutoCompleteList from "@/components/common/AutoCompleteList";
import { useMedicineAutoComplete } from "@/hooks/useMedicineAutoComplete";

type Props = {
    keyword: string;
    onSelect: (value: string) => void;
};

export default function MedicineAutoComplete({ keyword, onSelect }: Props) {

    const { data, isLoading } = useMedicineAutoComplete(keyword);

    if (keyword.length < 2) return null;

    return (
        <AutoCompleteList
            items={data ?? []}
            isLoading={isLoading}
            onSelect={onSelect}
        />
    );
}
