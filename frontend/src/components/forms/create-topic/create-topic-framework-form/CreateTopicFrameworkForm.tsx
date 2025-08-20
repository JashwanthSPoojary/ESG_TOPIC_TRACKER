import FormInput from "../../../ui/form-input/FormInput";
import FormSelect from "../../../ui/form-select/FormSelect";
import FormWrapper from "../../../ui/formWrapper/FormWrapper";
import "./CreateTopicFrameworkForm.scss";
import FormSubWrapper from "../../../ui/form-sub-wrapper/FormSubWrapper";
import { FiPlus } from "react-icons/fi";
import type { TopicList } from "../../../../types/form.types";

const CreateTopicFrameworkForm = ({
  formData,
  setFormData,
}: {
  formData: TopicList;
  setFormData: React.Dispatch<React.SetStateAction<TopicList>>;
}) => {
  const onAddReferences = () => {
    setFormData((prev) => {
      return {
        ...prev,
        frameworkReferences: [
          ...prev.frameworkReferences,
          {
            code: "",
            desc: "",
            type: "",
          },
        ],
      };
    });
  };
  const onCancelAddReferences = (index: number) => {
    setFormData((prev) => {
      return {
        ...prev,
        frameworkReferences: prev.frameworkReferences.filter(
          (_, i) => i !== index
        ),
      };
    });
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index: number
  ) => {
    setFormData((prev) => {
      return {
        ...prev,
        frameworkReferences: prev.frameworkReferences.map((item, i) => {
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
      heading="Framework References"
      buttonName="Add Reference"
      isButton={true}
      onAdd={onAddReferences}
      Icon={FiPlus}
    >
      <div className="framework-references">
        {formData.frameworkReferences.map((item, index) => (
          <FormSubWrapper
            key={index}
            heading="Reference"
            onCancelAddElements={onCancelAddReferences}
            index={index}
            isClosable={formData.frameworkReferences.length > 1}
          >
            {/* <div className="framework-references-row"> */}
              <FormSelect
              labelName="Framework"
              options={[
                { label: "ESRS", value: "esrs" },
                { label: "GRI", value: "gri" },
                { label: "SASB", value: "sasb" },
                { label: "TCFD", value: "tcfd" },
                { label: "SDG", value: "sdg" },
                { label: "CDP", value: "cdp" },
              ]}
              onChange={(e) => handleChange(e, index)}
              value={item.type}
              name="type"
            />
            <FormInput
              labelName="Reference Code"
              placeholder="e.g., ESRS E3"
              inputValue={item.code}
              onChange={(e) => handleChange(e, index)}
              name="code"
            />

            <FormInput
              labelName="Description"
              placeholder="e.g., Water and Marine Resources"
              inputValue={item.desc}
              onChange={(e) => handleChange(e, index)}
              name="desc"
            />
            {/* </div> */}
          </FormSubWrapper>
        ))}
      </div>
    </FormWrapper>
  );
};

export default CreateTopicFrameworkForm;
