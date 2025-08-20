import { LuBuilding2 } from "react-icons/lu";
import Badge from "../../ui/badge/Badge";
import "./AppHeader.scss"

const AppHeader = () => {
    return ( 
        <div className="app-header">
            <div className="app-header-layer">
              <div className="app-header-layer-left">
                <div className="app-header-layer-left-icon">
                  <LuBuilding2 size={20} color="#2563EB" />
                </div>
                <div className="app-header-layer-left-text">
                  <h3>Global Logistics Corp</h3>
                  <p>Air Freight & Logistics • International Freight</p>
                </div>
              </div>
              <div className="app-header-layer-right">
                <span>Active Frameworks</span>
                <Badge name="ESRS" color="blue" />
                <Badge name="GRI" color="blue" />
              </div>
            </div>
          </div>
     );
}
 
export default AppHeader;