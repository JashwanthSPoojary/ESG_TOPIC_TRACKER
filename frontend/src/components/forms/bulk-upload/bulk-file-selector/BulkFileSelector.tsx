import { LuFileText, LuUpload } from "react-icons/lu";
import "./BulkFileSelector.scss";
import Button from "../../../ui/button/Button";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

const BulkFileSelector = ({
  setFileInfo,
  fileInfo,
  setFile,
}: {
  fileInfo: {
    name: string;
    size: string;
  } | null;
  setFileInfo: React.Dispatch<
    React.SetStateAction<{
      name: string;
      size: string;
    } | null>
  >;
  setFile: React.Dispatch<React.SetStateAction<File | null>>;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const handleFileSelect = async (file: File) => {
    if (file) {
      const size =
        file.size < 1024 * 1024
          ? `${(file.size / 1024).toFixed(2)} KB`
          : `${(file.size / (1024 * 1024)).toFixed(2)} MB`;

      setFileInfo({
        name: file.name,
        size,
      });
      setFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="bulk-file-selector"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className={`bulk-file-selector-layer ${isDragging}`}>
        <div className="bulk-file-selector-item" onDrag={handleDrop}>
          {fileInfo ? (
            <>
              <LuFileText size={48} color="#16A34A" />
              <h3>{fileInfo.name}</h3>
              <p>{fileInfo.size}</p>
              <Button
                Icon={IoMdClose}
                buttonName="Remove file"
                onDo={() => {
                  setFileInfo(null);
                  setFile(null);
                }}
              />
            </>
          ) : (
            <>
              <LuUpload size={48} color="#9CA3AF" />
              <h3>Drop your CSV file here, or click to browse</h3>
              <p>Supports CSV files up to 10MB</p>
              <label className="file-label" htmlFor="bulk-upload-file">
                Select File
                <input
                  accept=".xlsx"
                  onChange={handleFileChange}
                  className="file-label-input"
                  id="bulk-upload-file"
                  type="file"
                  placeholder="Select File"
                  name="file"
                />
              </label>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkFileSelector;
