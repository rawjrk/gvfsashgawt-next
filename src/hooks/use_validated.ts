import { useState } from "react";

interface UseValidatedProps<TValue> {
  value: TValue;
  onChange: (value: TValue) => void;
  validate: (value: TValue) => boolean;
  toParsed: (draft: string) => TValue;
  toFormatted: (value: TValue) => string;
}

export const useValidated = <T>({
  value,
  onChange,
  validate,
  toParsed,
  toFormatted,
}: UseValidatedProps<T>) => {
  const [draft, setDraft] = useState<string | null>(null);

  const isEditing = draft !== null;

  const parsed = isEditing ? toParsed(draft) : value;
  const formatted = draft ?? toFormatted(value);

  const isValid = draft !== "" && validate(parsed);

  const commit = () => {
    if (isEditing && isValid && parsed !== value) {
      onChange(parsed);
    }
    setDraft(null);
  };

  const revert = () => setDraft(null);

  return {
    draft,
    setDraft,
    isValid,
    formatted,
    commit,
    revert,
  };
};
