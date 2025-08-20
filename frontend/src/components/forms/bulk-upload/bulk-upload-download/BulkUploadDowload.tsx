import { LuDownload } from "react-icons/lu";
import Button from "../../../ui/button/Button";
import "./BulkUploadDowload.scss";

const BulkUploadDowload = () => {
  const handleDownload = () =>{
    const a = document.createElement('a');
    a.href = "/topic_template.csv"
    a.download = "topic_template"
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  return (
    <div className="bulk-upload-dowload">
      <div className="bulk-upload-dowload-layer">
        <div className="bulk-upload-dowload-left">
          <h3>Download Template</h3>
          <p>Use our CSV template to ensure proper formatting</p>
        </div>
        <div className="bulk-upload-dowload-right">
            <Button Icon={LuDownload} onDo={handleDownload} buttonName="Download Template" />
        </div>
      </div>
    </div>
  );
};

export default BulkUploadDowload;
