import { LuSave } from "react-icons/lu";
import Button from "../../../ui/button/Button";
import "./EditTopicFooter.scss";
import type { TopicList } from "../../../../types/form.types";
import axios from "axios";
const EditTopicFooter = ({
  onCloseEditTopic,
  editIndex,
  formData,
  setData,
  setFormData,
  setEditIndex,
}: {
  onCloseEditTopic: () => void;
  editIndex: string | null;
  formData: TopicList;
  setData: React.Dispatch<React.SetStateAction<TopicList[]>>;
  setFormData: React.Dispatch<React.SetStateAction<TopicList>>;
  setEditIndex: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const handleSubmit = async () => {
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

    const basicInfo = {
      name:formData.name,
      code:formData.code,
      desc:formData.desc,
      type:formData.type
    }

    try {
      const updateData  = {
      ...basicInfo,
      frameworkReferences: nonEmptyFrameWorks,
      subtopics: nonEmptySubtopic,
    }
    console.log("updated data: ");
    console.log(updateData);
    console.log("Edit index :" );
    
    console.log(editIndex);
    
    
    
      await axios.put(`http://localhost:3000/topics/${editIndex}`, updateData);
    } catch (error) {
      console.log(error);
      
    }

    setData((prev) => {
      const data = prev.map((item) => {
        if (item.id === editIndex) {
          return {
            ...formData,
            frameworkReferences: nonEmptyFrameWorks,
            subtopics: nonEmptySubtopic,
          };
        }
        return item;
      });
      return data;
    });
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
    setEditIndex(null);
    onCloseEditTopic();
  };
  return (
    <div className="edit-topic-footer">
      <div className="edit-topic-footer-headings">
        <p>Changes will be applied to the topic and its configuration</p>
      </div>
      <div className="edit-topic-footer-buttons">
        <Button buttonName="Cancel" onDo={onCloseEditTopic} />
        <Button
          Icon={LuSave}
          buttonName="Edit Topic"
          onDo={handleSubmit}
          className="black"
        />
      </div>
    </div>
  );
};

export default EditTopicFooter;
