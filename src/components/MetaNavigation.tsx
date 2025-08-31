import { PageSummary } from "./PageSummary";
import { LanguageFilter } from "./LanguageFilter";
import styles from "./MetaNavigation.module.scss";

type MetaNavigationProps = {
    total: number;
    start: number;
    end: number;
    langValue: string;
    langOnChange: (value: string) => void;
};

export const MetaNavigation = ({
    total,
    start,
    end,
    langValue,
    langOnChange,
}: MetaNavigationProps) => {
    return (
        <nav className={styles.metanavigation}>
            <PageSummary total={total} start={start} end={end} />
            <LanguageFilter value={langValue} onChange={langOnChange} />
        </nav>
    );
};
