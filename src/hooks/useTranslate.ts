import { useCallback } from "react";
import { useCommerceStore } from "../store/commerceStore";
import { translate, type TranslationKey } from "../utils/translations";

export function useTranslate() {
  const language = useCommerceStore((state) => state.language);
  return useCallback(
    (key: TranslationKey) => translate(language, key),
    [language],
  );
}
