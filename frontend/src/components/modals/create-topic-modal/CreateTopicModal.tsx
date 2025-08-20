import type { TopicList } from "../../../types/form.types";
import CreateTopicBasicForm from "../../forms/create-topic/create-topic-basic-form/CreateTopicBasicForm";
import CreateTopicFooter from "../../forms/create-topic/create-topic-form-footer/CreateTopicFooter";
import CreateTopicFrameworkForm from "../../forms/create-topic/create-topic-framework-form/CreateTopicFrameworkForm";
import CreateTopicHeader from "../../forms/create-topic/create-topic-header/CreateTopicHeader";
import CreateTopicSubTopicForm from "../../forms/create-topic/create-topic-sub-topic-form/CreateTopicSubTopicForm";
import ModalWrapper from "../../ui/modalwrapper/ModalWrapper";
import "./CreateTopicModal.scss";

interface CreateTopicModalProps {
  formData:TopicList,
  setFormData:React.Dispatch<React.SetStateAction<TopicList>>;
  isOpenCreateTopic: boolean;
  onCloseCreateTopic: () => void;
  setData: React.Dispatch<React.SetStateAction<TopicList[]>>;
  error:string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const CreateTopicModal = ({
  formData,
  setFormData,
  isOpenCreateTopic,
  onCloseCreateTopic,
  setData,
  error,
  setError
}: CreateTopicModalProps) => {

  return (
    <ModalWrapper isOpen={isOpenCreateTopic} onClose={onCloseCreateTopic}>
        <CreateTopicHeader />
        <CreateTopicBasicForm setFormData={setFormData} formData={formData} />
        <CreateTopicFrameworkForm setFormData={setFormData} formData={formData}/>
        <CreateTopicSubTopicForm formData={formData} setFormData={setFormData} />
        <CreateTopicFooter error={error} setError={setError}  formData={formData} setData={setData} setFormData={setFormData}  onCloseCreateTopic={onCloseCreateTopic}/>
    </ModalWrapper>
  );
};

export default CreateTopicModal;
