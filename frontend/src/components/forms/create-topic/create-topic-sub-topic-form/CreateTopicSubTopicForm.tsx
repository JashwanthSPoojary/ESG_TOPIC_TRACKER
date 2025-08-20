import "./CreateTopicSubTopicForm.scss";
import FormSubWrapper from "../../../ui/form-sub-wrapper/FormSubWrapper";
import FormWrapper from "../../../ui/formWrapper/FormWrapper";
import FormInput from "../../../ui/form-input/FormInput";
import { FiPlus } from "react-icons/fi";
import type { TopicList } from "../../../../types/form.types";

const CreateTopicSubTopicForm = ({
  formData,
  setFormData,
}: {
  formData: TopicList;
  setFormData: React.Dispatch<React.SetStateAction<TopicList>>;
}) => {
  const onAddSubtopic = () => {
    setFormData((prev) => {
      return {
        ...prev,
        subtopics: [
          ...prev.subtopics,
          {
            name: "",
            code: "",
            desc: "",
            industries: "Air Fright and Logistics",
          },
        ],
      };
    });
  };
  const onCancelSubtopic = (index: number) => {
    setFormData((prev) => {
      return {
        ...prev,
        subtopics: prev.subtopics.filter((_, i) => i !== index),
      };
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    index: number
  ) => {
    setFormData((prev) => {
      return {
        ...prev,
        subtopics: prev.subtopics.map((item, i) => {
          if (i == index) {
            return { ...item, [e.target.name]: e.target.value };
          }
          return item;
        }),
      };
    });
  };

  return (
    <FormWrapper
      heading="Subtopics"
      buttonName="Add Subtopic"
      isButton={true}
      onAdd={onAddSubtopic}
      Icon={FiPlus}
    >
      <div className="">
        
      </div>
      {formData.subtopics.map((item, index) => (
        <FormSubWrapper
          heading="Subtopic"
          isClosable={formData.subtopics.length > 1}
          key={index}
          index={index}
          onCancelAddElements={onCancelSubtopic}
        >
          <div className="sub-topic-container">
            <div className="create-topic-basic-form-inputs-topics">
              <FormInput
                labelName="Subtopic Name"
                placeholder="e.g., Water Consumption"
                inputValue={item.name}
                onChange={(e) => handleChange(e, index)}
                name="name"
              />
              <FormInput
                labelName="Subtopic Code"
                placeholder="e.g., CUSTOM-W1"
                inputValue={item.code}
                onChange={(e) => handleChange(e, index)}
                name="code"
              />
            </div>
            <div className="create-topic-basic-form-inputs-descriptions">
              <div>
                <label htmlFor="">Description</label>
                <textarea
                  value={item.desc}
                  name="desc"
                  onChange={(e)=>handleChange(e,index)}
                  placeholder="Describle the topic and its scope..."
                />
              </div>
            </div>
          </div>
        </FormSubWrapper>
      ))}
    </FormWrapper>
  );
};

export default CreateTopicSubTopicForm;
