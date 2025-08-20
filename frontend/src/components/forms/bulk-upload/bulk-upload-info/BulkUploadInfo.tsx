import { LuCircleAlert, LuCircleCheck } from "react-icons/lu";
import "./BulkUploadInfo.scss"
const BulkUploadInfo = () => {
    return ( 
        <div className="bulk-upload-info">
            <div className="bulk-upload-info-head">
                <LuCircleCheck size={15} color="#16A34A"/>
                <h3>Validation Complete</h3>
            </div>
            <div className="bulk-upload-info-stats">
                <div className="bulk-upload-info-stats-item">
                    <div className="bulk-upload-info-stats-item-head">
                        25
                    </div>
                    <div className="bulk-upload-info-stats-item-p">
                        Total Rows
                    </div>
                </div>
                <div className="bulk-upload-info-stats-item">
                    <div style={{color:"#16A34A"}} className="bulk-upload-info-stats-item-head">
                        23
                    </div>
                    <div className="bulk-upload-info-stats-item-p">
                        Valid Rows
                    </div>
                </div>
                <div className="bulk-upload-info-stats-item">
                    <div style={{color:"#2563EB"}} className="bulk-upload-info-stats-item-head">
                        5
                    </div>
                    <div className="bulk-upload-info-stats-item-p">
                        New Topics
                    </div>
                </div>
                <div className="bulk-upload-info-stats-item">
                    <div style={{color:"#9333EA"}} className="bulk-upload-info-stats-item-head">
                        18
                    </div>
                    <div className="bulk-upload-info-stats-item-p">
                        New Subtopics
                    </div>
                </div>
            </div>
            <div className="bulk-upload-info-issues">
                <div className="bulk-upload-info-issues-head">
                    <LuCircleAlert size={15} color="#EA580C"/>
                    <h3>
                        2 Issues Found
                    </h3>
                </div>
                <div className="bulk-upload-info-issues-p">
                    Row 3: Missing topic code
                </div>
                <div className="bulk-upload-info-issues-p">
                    Row 15: Invalid ESG pillar value
                </div>
            </div>
        </div>
     );
}
 
export default BulkUploadInfo;