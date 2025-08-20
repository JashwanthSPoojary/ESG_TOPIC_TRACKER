import {
  LuMenu,
  LuPlus,
  LuSettings,
  LuSlidersVertical,
  LuUpload,
  LuX,
} from "react-icons/lu";
import Button from "../../ui/button/Button";
import "./AppNavbar.scss";

const AppNavbar = ({
  setIsOpenCreateTopic,
  openMenu,
  setOpenMenu,
  setIsOpenBulkUpload
}: {
  setIsOpenCreateTopic: (val: boolean) => void;
  openMenu: boolean;
  setOpenMenu: (val: boolean) => void;
  setIsOpenBulkUpload:(val: boolean) => void;
}) => {
  return (
    <div className="app-navbar">
      <div className="app-navbar-p1">
        <div className="app-navbar-left">
          <h1>Topic Library</h1>
          <p>Double Materiality Assessment Configuration</p>
        </div>
        <div className="app-navbar-right-v2">
          {openMenu ? (
            <Button onDo={() => setOpenMenu(!openMenu)} Icon={LuX} />
          ) : (
            <Button onDo={() => setOpenMenu(!openMenu)} Icon={LuMenu} />
          )}
        </div>
        <div className="app-navbar-right">
          <Button
            buttonName="Assessment level: Subtopic"
            onDo={() => {}}
            Icon={LuSlidersVertical}
          />
          <Button
            buttonName="Configure Frameworks"
            onDo={() => {}}
            Icon={LuSettings}
          />

          <Button buttonName="Bulk Upload" onDo={() => setIsOpenBulkUpload(true)} Icon={LuUpload} />

          <Button
            buttonName="Create Topic"
            onDo={() => setIsOpenCreateTopic(true)}
            Icon={LuPlus}
            className="black"
          />
        </div>
      </div>
      {openMenu ? (
        <div className="app-navbar-p2">
          <Button
            buttonName="Assessment level: Subtopic"
            onDo={() => {}}
            Icon={LuSlidersVertical}
          />
          <Button
            buttonName="Configure Frameworks"
            onDo={() => {}}
            Icon={LuSettings}
          />

          <Button buttonName="Bulk Upload" onDo={() => setIsOpenBulkUpload(true)} Icon={LuUpload} />

          <Button
            buttonName="Create Topic"
            onDo={() => setIsOpenCreateTopic(true)}
            Icon={LuPlus}
            className="black"
          />
        </div>
      ) : null}
    </div>
  );
};

export default AppNavbar;
