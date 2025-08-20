import type { TopicList } from "../../../../types/form.types";
import Badge from "../../../ui/badge/Badge";
import FormWrapper from "../../../ui/formWrapper/FormWrapper";
import "./EditSubtopicShow.scss";

const EditSubtopicShow = ({ formData }: { formData: TopicList }) => {
  return (
    <>
      {formData.subtopics.length > 1 ? (
        <FormWrapper heading="Subtopics (2)">
          <div className="edit-subtopic-show">
            {formData.subtopics.map((item, index) => (
              <div key={index} className="edit-subtopic-show-card">
                <span>{item.name}</span>
                <Badge name={item.code} color="transparent" />
              </div>
            ))}
          </div>
        </FormWrapper>
      ) : null}
    </>
  );
};

export default EditSubtopicShow;
