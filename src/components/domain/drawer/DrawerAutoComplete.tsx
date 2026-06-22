import AutoCompleteList from "@/components/common/AutoCompleteList";
import { useDrawerAutoComplete } from "@/hooks/useDrawerAutoComplete";

type Props = {
    keyword: string;
    onSelect: (value: string) => void;
};

export default function DrawerAutoComplete({ keyword, onSelect }: Props) {
    const { data, isLoading } = useDrawerAutoComplete(keyword);

    if (keyword.trim().length < 2) return null;

    return (
        <AutoCompleteList
            items={data ?? []}
            isLoading={isLoading}
            onSelect={onSelect}
        />
    );
}
