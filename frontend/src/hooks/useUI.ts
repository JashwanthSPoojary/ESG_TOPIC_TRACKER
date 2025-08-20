import { useEffect, useState } from "react";
import type { TopicList } from "../types/form.types";
import axios from "axios";

const useUI = () => {
  const [openMenu,setOpenMenu] = useState<boolean>(false);
  const [data, setData] = useState<TopicList[]>([]);
  const [editIndex,setEditIndex] = useState<string|null>(null);
  const [isOpenCreateTopic, setIsOpenCreateTopic] = useState<boolean>(false);
  const [isOpenBulkUpload, setIsOpenBulkUpload] = useState<boolean>(false);
  const [isOpenEditTopic, setIsOpenEditTopic] = useState<boolean>(false);
  const [openCards, setOpenCards] = useState<Set<number>>(new Set());
  const [error,setError] = useState<string|null>(null);
  const [formData, setFormData] = useState<TopicList>({
    name: "",
    code: "",
    desc: "",
    type: "",
    frameworkReferences: [
      {
        type: "",
        code: "",
        desc: "",
      },
    ],
    subtopics: [
      {
        name: "",
        code: "",
        desc:"",
      },
    ],
  });

  const onCloseCreateTopic = () => {
    setError(null);
    setIsOpenCreateTopic(false);
    setFormData({
    name: "",
    code: "",
    desc: "",
    type: "",
    frameworkReferences: [
      {
        type: "",
        code: "",
        desc: "",
      },
    ],
    subtopics: [
      {
        name: "",
        code: "",
        desc:"",
      },
    ],
  })
  };
  const onToggleCards = (id: number) => {
    setOpenCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
        return newSet;
      }
      newSet.add(id);
      return newSet;
    });
  };
  const onCloseBulkUpload = () => {
    setError(null);
    setIsOpenBulkUpload(false);
  }
  const onCloseEditTopic = () => {
    setError(null);
    setIsOpenEditTopic(false);
    setFormData({
      name: "",
      code: "",
      desc: "",
      type: "",
      frameworkReferences: [
        {
          type: "",
          code: "",
          desc: "",
        },
      ],
      subtopics: [
        {
          name: "",
          code: "",
          desc:"",
        },
      ],
    });
  };
  const handleEditOpen = (index:string) => {
    setEditIndex(index);
    setIsOpenEditTopic(true);
  }

  useEffect(()=>{
    const fetchFunc = async () => {
      const data = await axios.get("http://localhost:3000/topics");
      const selectedData = data.data ? data.data : [];
      setData(selectedData)
    }
    fetchFunc();
  },[])
  return {
    isOpenCreateTopic,
    isOpenEditTopic,
    openCards,
    onCloseCreateTopic,
    onCloseEditTopic,
    setIsOpenCreateTopic,
    setIsOpenEditTopic,
    onToggleCards,
    handleEditOpen,
    formData,
    setData,
    editIndex,
    data,
    setFormData,setEditIndex,openMenu,setOpenMenu,
    setIsOpenBulkUpload,
    isOpenBulkUpload,
    onCloseBulkUpload,
    error,
    setError
  };
};

export default useUI;
