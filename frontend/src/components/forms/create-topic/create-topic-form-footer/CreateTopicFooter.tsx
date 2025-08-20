import { LuSave } from "react-icons/lu";
import Button from "../../../ui/button/Button";
import "./CreateTopicFooter.scss";
import type { TopicList } from "../../../../types/form.types";
import { useMemo } from "react";
import axios from "axios";

const CreateTopicFooter = ({
  onCloseCreateTopic,
  formData,
  setData,
  setFormData,
  error,
  setError,
}: {
  onCloseCreateTopic: () => void;
  formData: TopicList;
  setData: React.Dispatch<React.SetStateAction<TopicList[]>>;
  setFormData: React.Dispatch<React.SetStateAction<TopicList>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const handleSubmit = async () => {
    setError(null);
    const nonEmptySubtopic = formData.subtopics.filter((item) => {
      if (!item.name || !item.desc || !item.code) {
        return false;
      }
      return true;
    });
    const nonEmptyFrameWorks = formData.frameworkReferences.filter((item) => {
      if (!item.code || !item.desc || !item.type) {
        return false;
      }
      return true;
    });
    try {
      const createData = {
        ...formData,
        frameworkReferences: nonEmptyFrameWorks,
        subtopics: nonEmptySubtopic,
      }
      console.log(createData);
      
      const res = await axios.post("http://localhost:3000/topics", createData );
      const topicId = res.data.id;
      setData((prev) => [
        ...prev,
        {
          ...formData,
          id: topicId,
          frameworkReferences: nonEmptyFrameWorks,
          subtopics: nonEmptySubtopic,
        },
      ]);
    } catch (error) {
      setError("Something went wrong");
      console.log(error);
      return
    }
    setFormData({
      code: "",
      desc: "",
      frameworkReferences: [
        {
          code: "",
          desc: "",
          type: "",
        },
      ],
      name: "",
      subtopics: [
        {
          code: "",
          name: "",
          desc: "",
        },
      ],
      type: "",
    });
    onCloseCreateTopic();
  };
  const disable = useMemo(() => {
    if (!formData.name || !formData.desc || !formData.code || !formData.type) {
      return true;
    }
    return false;
  }, [formData]);

  return (
    <div className="create-topic-footer">
      <div className="create-topic-footer-headings">
        {error ? (
          <>
            <span style={{ color: "red" }}>{error}</span>
          </>
        ) : null}
        <p>Custom topics will be available for all assessments</p>
      </div>
      <div className="create-topic-footer-buttons">
        <Button buttonName="Cancel" onDo={onCloseCreateTopic} />
        <Button
          Icon={LuSave}
          buttonName="Create Topic"
          onDo={handleSubmit}
          className="black"
          disabled={disable}
        />
      </div>
    </div>
  );
};

export default CreateTopicFooter;
