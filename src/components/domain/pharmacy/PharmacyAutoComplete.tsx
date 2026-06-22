import AutoCompleteList from "@/components/common/AutoCompleteList";
import { usePharmacyAutoComplete } from "@/hooks/usePharmacyAutoComplete";

type Props = {
    keyword: string;
    onSelect: (value: string, id?: number | string) => void;
};

export default function PharmacyAutoComplete({ keyword, onSelect }: Props) {
    const { data, isLoading } = usePharmacyAutoComplete(keyword);

    if (keyword.trim().length < 2) return null;

    const items = data?.map((item) => ({
        id: item.id,
        name: `${item.name} · ${item.location}`,
    })) ?? [];

    return (
        <AutoCompleteList
            items={items}
            isLoading={isLoading}
            onSelect={onSelect}
        />
    );
}
