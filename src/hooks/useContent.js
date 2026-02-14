import { useCallback, useEffect, useState } from "react";
import { getContent, updateContent } from "../services/contentService.js";

const useContent = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadContent = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getContent();
      setContent(data);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load content";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const saveContent = useCallback(async (data) => {
    const updated = await updateContent(data);
    setContent(updated);
    return updated;
  }, []);

  return { content, loading, error, reload: loadContent, saveContent };
};

export default useContent;
