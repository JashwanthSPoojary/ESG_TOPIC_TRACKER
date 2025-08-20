import "./App.scss";
import CreateTopicModal from "./components/modals/create-topic-modal/CreateTopicModal";
import AppNavbar from "./components/features/app-navbar/AppNavbar";
import AppHeader from "./components/features/app-header/AppHeader";
import AppStatistics from "./components/features/app-statistics/AppStatistics";
import AppNavigation from "./components/features/app-navigation/AppNavigation";
import EditTopicModal from "./components/modals/edit-topic-modal/EditTopicModal";
import useUI from "./hooks/useUI";
import AppCards from "./components/features/app-cards/AppCards";
import useData from "./hooks/useData";
import BulkUploadModal from "./components/modals/bulk-upload-modal/BulkUploadModal";

const App = () => {
  const {
    isOpenCreateTopic,
    isOpenEditTopic,
    openCards,
    onCloseCreateTopic,
    onCloseEditTopic,
    onToggleCards,
    setIsOpenCreateTopic,
    editIndex,
    formData,
    handleEditOpen,
    setData,
    data,
    setFormData,
    setEditIndex,
    openMenu,
    setOpenMenu,
    setIsOpenBulkUpload,
    onCloseBulkUpload,
    isOpenBulkUpload,
    error,
    setError
  } = useUI();
  const { editData, filteredData, stats, search, setSearch } = useData(
    data,
    editIndex
  );

  return (
    <>
      <CreateTopicModal
        isOpenCreateTopic={isOpenCreateTopic}
        onCloseCreateTopic={onCloseCreateTopic}
        formData={formData}
        setFormData={setFormData}
        setData={setData}
        error={error}
        setError={setError}
      />
      <EditTopicModal
        isOpenEditTopic={isOpenEditTopic}
        onCloseEditTopic={onCloseEditTopic}
        formData={formData}
        setFormData={setFormData}
        editData={editData}
        setData={setData}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />
      <BulkUploadModal
      onCloseBulkUpload={onCloseBulkUpload}
      isOpenBulkUpload={isOpenBulkUpload}
      setData={setData}
      error={error}
      setError={setError}
      />
      <div className="app">
        <div className="app-container">
          <AppNavbar
            setIsOpenCreateTopic={setIsOpenCreateTopic}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            setIsOpenBulkUpload={setIsOpenBulkUpload}
          />
          <AppHeader />
          <AppStatistics stats={stats} />
          <AppNavigation search={search} setSearch={setSearch} />
          <AppCards
            data={filteredData}
            onToggleCards={onToggleCards}
            openCards={openCards}
            handleEditOpen={handleEditOpen}
            editIndex={editIndex as string}
          />
        </div>
      </div>
    </>
  );
};

export default App;
