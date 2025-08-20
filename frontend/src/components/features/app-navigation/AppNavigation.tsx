import { LuFilter, LuSearch } from "react-icons/lu";
import "./AppNavigation.scss";
import Button from "../../ui/button/Button";

const AppNavigation = ({search,setSearch}:{search:string;setSearch:(val:string)=>void}) => {
  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
    setSearch(e.target.value);
  }
  return (
    <div className="app-navigation">
      <div className="app-navigation-search">
        <span>
          <LuSearch />
        </span>
        <input type="text" value={search} onChange={handleChange} placeholder="Search Topics or codes..." />
      </div>
      <Button buttonName="Filter" onDo={() => {}} Icon={LuFilter} />
    </div>
  );
};

export default AppNavigation;
