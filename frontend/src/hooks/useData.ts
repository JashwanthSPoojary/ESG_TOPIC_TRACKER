import { useMemo, useState } from "react";
import type { TopicList } from "../types/form.types";

const useData = (data: TopicList[], editIndex: string | null) => {
  const [search, setSearch] = useState<string>("");

  const filteredData = useMemo(() => {
    const safeData = Array.isArray(data) ? data : [];
    return safeData.filter((item) =>
      item.name.toLowerCase().startsWith(search.toLowerCase())
    );
  }, [data, search]);
  const editData = useMemo(() => {
    const result = filteredData.filter((item)=>item.id===editIndex)[0];
    return result;
  }, [editIndex, filteredData]);
  const stats = useMemo(() => {
    const totalTopic = data.length;
    const totalFrameworkReferences = data.reduce((total, item) => {
      return total + item.frameworkReferences.length;
    }, 0);
    const totalSubtopics = data.reduce((total, item) => {
      return total + item.subtopics.length;
    }, 0);
    return {
      totalTopic,
      totalSubtopics,
      totalFrameworkReferences,
    };
  }, [data]);

  return {
    editData,
    filteredData,
    search,
    stats,
    setSearch,
  };
};

export default useData;
