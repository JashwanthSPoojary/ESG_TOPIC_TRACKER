import { LuSave } from "react-icons/lu";
import Button from "../../../ui/button/Button";
import "./BulkUploadFooter.scss";
import axios from "axios";
import type { TopicList } from "../../../../types/form.types";

const BulkUploadFooter = ({
  onCloseBulkUpload,
  file,
  showLoader,
  setData,
  error,
  setError
}: {
  onCloseBulkUpload: () => void;
  file: File | null;
  showLoader: boolean;
  setData: React.Dispatch<React.SetStateAction<TopicList[]>>;
  error:string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;

}) => {
  const handleSubmit = async () => {
    setError(null);
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const data = await axios.post("http://localhost:3000/topics/upload", formData);
      setData((prev) => [...prev, ...data.data]);
      onCloseBulkUpload();
    } catch (error) {
      setError("something went wrong")
      console.log(error);
    }
  };
  return (
    <div className="bulk-upload-footer">
      <div className="bulk-upload-footer-headings">
        {error ? (
          <>
            <span style={{ color: "red" }}>{error}</span>
          </>
        ) : null}
        <p>Upload a CSV file to get started</p>
      </div>
      <div className="bulk-upload-footer-buttons">
        <Button buttonName="Cancel" onDo={onCloseBulkUpload} />
        <Button
          Icon={LuSave}
          buttonName="Import Topics"
          onDo={handleSubmit}
          className="black"
          disabled={showLoader ? true : file ? false : true}
        />
      </div>
    </div>
  );
};

export default BulkUploadFooter;
