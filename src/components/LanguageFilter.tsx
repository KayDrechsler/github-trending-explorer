import styles from "./LanguageFilter.module.scss";

type LanguageFilterProps = { value: string; onChange: (lang: string) => void };

const LANGS = [
    "all",
    "C#",
    "C++",
    "CSS",
    "Go",
    "JavaScript",
    "Java",
    "Kotlin",
    "PHP",
    "Python",
    "Ruby",
    "TypeScript",
];

export const LanguageFilter = ({ value, onChange }: LanguageFilterProps) => {
    return (
        <label className={styles.wrapper}>
            <span>Filter by language: </span>
            <select
                className={styles.filterbox}
                aria-label="Filter by language"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                {LANGS.map((l) => (
                    <option key={l} value={l}>
                        {l}
                    </option>
                ))}
            </select>
        </label>
    );
};
