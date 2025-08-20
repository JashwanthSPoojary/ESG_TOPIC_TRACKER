import { LuChevronDown, LuChevronRight, LuCircleCheck, LuEye, LuPen, LuPlus, LuSquarePen, LuTarget, LuUsers } from "react-icons/lu";
import Button from "../../ui/button/Button";
import "./AppCards.scss"
import MiniCard from "../../ui/mini-card/MiniCard";
import type { TopicList } from "../../../types/form.types";
import Badge from "../../ui/badge/Badge";

interface AppCardsProps{
    data:TopicList[];
    openCards:Set<number>;
    onToggleCards:(id: number) => void;
    handleEditOpen: (index:string)=>void;
    editIndex: string;
}

const AppCards = ({data,openCards,onToggleCards,handleEditOpen}:AppCardsProps) => {
    return ( 
        <div className="app-cards">
            {data.map((item,index) => (
              <div key={item.id} className="app-card">
                <div className="app-card-layer">
                  <div className="app-card-header">
                    <div className="app-card-dropdown">
                      <button onClick={() => onToggleCards(index)}>
                        {openCards.has(index) ? (
                          <LuChevronDown size={15} />
                        ) : (
                          <LuChevronRight size={15} />
                        )}
                      </button>
                    </div>
                    <div className="app-card-header-head">
                      <div className="app-card-header-head-p1">
                        <h3>{item.name}</h3>
                        <Badge name={item.code} color="transparent" />
                        <Badge name={item.type}/>
                        <Badge
                          name="configured"
                          color="green"
                          Icon={LuCircleCheck}
                        />
                      </div>
                      <div className="app-card-header-head-p2">
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  </div>
                  <div className="app-card-edit">
                    <Button
                      Icon={LuSquarePen}
                      onDo={() => handleEditOpen(item?.id as string)}
                    />
                    <Button Icon={LuEye} onDo={() => {}} />
                  </div>
                </div>
                {openCards.has(index) ? (
                  <div className="app-card-dropdown">
                    <div className="app-card-dropdown-framework">
                      <h4>Framework References</h4>
                      <div className="app-card-dropdown-framework-mini-cards">
                        {item.frameworkReferences.map((elm) => (
                          <MiniCard
                            badgeName={elm.type}
                            name={elm.code}
                            subName={elm.desc}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="app-card-dropdown-subtopic">
                      <div className="app-card-dropdown-subtopic-head">
                        <h4>Subtopics ({item.subtopics.length})</h4>
                        <Button Icon={LuPlus} buttonName="Add Subtopic" />
                      </div>
                      <div className="app-card-dropdown-subtopic-cards">
                        {item.subtopics.map((elm,index) => (
                          <div key={index} className="app-card-dropdown-subtopic-card">
                            <div className="app-card-dropdown-subtopic-card-p1">
                              <div className="app-card-dropdown-subtopic-card-p1-head">
                                <h5>{elm.name}</h5>
                                <Badge name={elm.code} color="transparent" />
                              </div>
                              <div className="app-card-dropdown-subtopic-card-p1-desc">
                                <span className="app-card-dropdown-subtopic-card-p1-desc-r1">
                                  Industries:
                                </span>
                                <Badge name="Air Flights and Industries" color="clay" />
                              </div>
                            </div>
                            <div className="app-card-dropdown-subtopic-card-p2">
                              <Button Icon={LuUsers} buttonName="Assign" />
                              <Button Icon={LuTarget} buttonName="IROs" />
                              <Button Icon={LuPen} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
     );
}
 
export default AppCards;