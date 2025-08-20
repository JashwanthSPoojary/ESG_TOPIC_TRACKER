import { useEffect } from "react";
import type { TopicList } from "../../../types/form.types";
import CreateTopicBasicForm from "../../forms/create-topic/create-topic-basic-form/CreateTopicBasicForm";
import CreateTopicFrameworkForm from "../../forms/create-topic/create-topic-framework-form/CreateTopicFrameworkForm";
import EditSubtopicShow from "../../forms/edit-topic/edit-subtopic-show/EditSubtopicShow";
import EditTopicFooter from "../../forms/edit-topic/edit-topic-form-footer/EditTopicFooter";
import EditTopicHeader from "../../forms/edit-topic/edit-topic-header/EditTopicHeader";
import ModalWrapper from "../../ui/modalwrapper/ModalWrapper";
import "./EditTopicModal.scss";
interface EditTopicModalProps {
  isOpenEditTopic: boolean;
  onCloseEditTopic: () => void;
  formData: TopicList;
  setFormData: React.Dispatch<React.SetStateAction<TopicList>>;
  editData: TopicList;
  editIndex: string | null;
  setData: React.Dispatch<React.SetStateAction<TopicList[]>>;
  setEditIndex:React.Dispatch<React.SetStateAction<string | null>>;
}
const EditTopicModal = ({
  isOpenEditTopic,
  onCloseEditTopic,
  formData,
  setFormData,
  editData,
  editIndex,
  setData,
  setEditIndex
}: EditTopicModalProps) => {
  useEffect(() => {
    if (!editData || !isOpenEditTopic ) return;
    setFormData(editData);
  }, [editData, isOpenEditTopic]);
  return (
    <ModalWrapper isOpen={isOpenEditTopic} onClose={onCloseEditTopic}>
      <EditTopicHeader />
      <CreateTopicBasicForm formData={formData} setFormData={setFormData} />
      <CreateTopicFrameworkForm formData={formData} setFormData={setFormData} />
      <EditSubtopicShow formData={formData} />
      <EditTopicFooter
        onCloseEditTopic={onCloseEditTopic}
        editIndex={editIndex}
        formData={formData}
        setData={setData}
        setFormData={setFormData}
        setEditIndex={setEditIndex}
      />
    </ModalWrapper>
  );
};

export default EditTopicModal;
