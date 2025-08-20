import {  LuSquarePen } from "react-icons/lu";
import "./EditTopicHeader.scss"
const EditTopicHeader = () => {
    return ( 
        <div className="edittopicheader">
            <div className="editopicheader-head"><LuSquarePen size={25}/><h2>Edit Topic</h2></div>
            <p>Modify topic details and framework references</p>
        </div>
     );
}
 
export default EditTopicHeader;