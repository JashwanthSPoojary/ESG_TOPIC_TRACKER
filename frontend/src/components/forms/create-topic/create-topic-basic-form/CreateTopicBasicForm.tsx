import { useEffect, useRef } from "react";
import type { TopicList } from "../../../../types/form.types";
import FormInput from "../../../ui/form-input/FormInput";
import FormSelect from "../../../ui/form-select/FormSelect";
import FormWrapper from "../../../ui/formWrapper/FormWrapper";
import "./CreateTopicBasicForm.scss";

const CreateTopicBasicForm = ({formData,setFormData}:{
  formData:TopicList,
  setFormData:React.Dispatch<React.SetStateAction<TopicList>>
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleChange  = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>{
    setFormData((prev)=>{
      return {...prev,[e.target.name]:e.target.value}
    })
  }
  useEffect(()=>{
    inputRef.current?.focus();
  },[]);
  return (
    <FormWrapper heading="Basic Information" isButton={false}>
      <div className="create-topic-basic-form-inputs-topics">
        <FormInput
          labelName="Topic Name *"
          placeholder="e.g., Water Management"
          inputValue={formData.name}
          onChange={handleChange}
          name="name"
          inputRef={inputRef}
        />
        <FormInput
          labelName="Topic Code *"
          placeholder="e.g., CUSTOM-W1"
          inputValue={formData.code}
          onChange={handleChange}
          name="code"
        />
      </div>
      <div className="create-topic-basic-form-inputs-descriptions">
        <div>
          <label htmlFor="">Description *</label>
          <textarea
          value={formData.desc}
          onChange={handleChange}
          name="desc"
           placeholder="Describle the topic and its scope..." />
        </div>
        <FormSelect
          labelName="ESG Pillar *"
          name="type"
          options={[
            { label: "Environment (E)", value: "E" },
            { label: "Social (S)", value: "S" },
            { label: "Governance (G)", value: "G" },
          ]}
          onChange={handleChange}
          value={formData.type}
        />
      </div>
    </FormWrapper>
  );
};

export default CreateTopicBasicForm;
