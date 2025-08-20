import { useEffect, useState } from "react";
import BulkFileSelector from "../../forms/bulk-upload/bulk-file-selector/BulkFileSelector";
import BulkUploadDowload from "../../forms/bulk-upload/bulk-upload-download/BulkUploadDowload";
import BulkUploadFooter from "../../forms/bulk-upload/bulk-upload-footer/BulkUploadFooter";
import BulkUploadHeader from "../../forms/bulk-upload/bulk-upload-header/BulkUploadHeader";
import ModalWrapper from "../../ui/modalwrapper/ModalWrapper";
import "./BulkUploadModal.scss";
import BulkUploadInfo from "../../forms/bulk-upload/bulk-upload-info/BulkUploadInfo";
import BulkUploadLoader from "../../forms/bulk-upload/bulk-upload-loader/BulkUploadLoader";
import type { TopicList } from "../../../types/form.types";
interface BulkUploadModalProps {
  isOpenBulkUpload: boolean;
  onCloseBulkUpload: () => void;
  setData:React.Dispatch<React.SetStateAction<TopicList[]>>;
  error:string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const BulkUploadModal = ({
  isOpenBulkUpload,
  onCloseBulkUpload,
  setData,
  error,
  setError
}: BulkUploadModalProps) => {
  const [file,setFile] = useState<File|null>(null)
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [showLoader,setShowLoader] = useState<boolean>(false);

  useEffect(()=>{
    setShowLoader(true);
    const timer = setTimeout(()=>setShowLoader(false),3000);
    return ()=> clearTimeout(timer);
  },[fileInfo]);
  return (
    <ModalWrapper isOpen={isOpenBulkUpload} onClose={onCloseBulkUpload}>
      <BulkUploadHeader />
      <BulkUploadDowload />
      <BulkFileSelector setFile={setFile} fileInfo={fileInfo} setFileInfo={setFileInfo} />
      {fileInfo ? (
        <>
          {showLoader?<BulkUploadLoader/>:<BulkUploadInfo/>}
        </>
      ) : null}
      <BulkUploadFooter  error={error} setError={setError} setData={setData} showLoader={showLoader} file={file}  onCloseBulkUpload={onCloseBulkUpload} />
    </ModalWrapper>
  );
};

export default BulkUploadModal;
