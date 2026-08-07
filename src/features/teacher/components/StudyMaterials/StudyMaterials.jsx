import React, { useState } from "react";
import styles from "./StudyMaterials.module.css";
import { classOptions, formatSize } from "./StudyMaterialsData";
import { downloadMaterial, buildNewItem } from "./StudyMaterialsUtils";
import {
  useStudyMaterials,
  studyMaterialsStore,
} from "../../data/studyMaterialsStore";
import { StudyMaterialsBanner } from "./StudyMaterialsBanner";
import { StudyMaterialsStats } from "./StudyMaterialsStats";
import { StudyMaterialsToolbar } from "./StudyMaterialsToolbar";
import { StudyMaterialsGrid } from "./StudyMaterialsGrid";
import { StudyMaterialsModal } from "./StudyMaterialsModal";

export const StudyMaterials = () => {
  const materials = useStudyMaterials();
  const [classFilter, setClassFilter] = useState("All Classes");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: "", class: classOptions[1], file: null });
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState(null);
  const filtered = materials.filter(
    (item) =>
      (classFilter === "All Classes" || item.class === classFilter) &&
      item.title.toLowerCase().includes(search.toLowerCase()),
  );
  const totalSize = materials.reduce((sum, m) => sum + m.size, 0);
  const classCount = new Set(materials.map((m) => m.class)).size;

  const handleDelete = (id) => {
    studyMaterialsStore.deleteMaterial(id);
  };

  const handleDownload = (item) => downloadMaterial(item);

  const handleOpenModal = () => {
    setForm({ title: "", class: classOptions[1], file: null });
    setFormError("");
    setShowModal(true);
  };

  const handleFileSelect = (file) => {
    setForm((prev) => ({ ...prev, file }));
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (!form.file) {
      setFormError("Please choose a file to upload — students need it to download.");
      return;
    }
    const newItem = buildNewItem(form);
    studyMaterialsStore.addMaterial(newItem);
    setShowModal(false);
    setForm({ title: "", class: classOptions[1], file: null });
    setMessage({ text: `"${newItem.title}" uploaded successfully.` });
    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className={styles.container}>
      <StudyMaterialsBanner message={message} onUploadClick={handleOpenModal} />
      <StudyMaterialsStats
        totalMaterials={materials.length}
        classCount={classCount}
        totalSize={formatSize(totalSize)}
      />
      <StudyMaterialsToolbar
        search={search}
        onSearchChange={setSearch}
        classFilter={classFilter}
        onFilterChange={setClassFilter}
      />
      <StudyMaterialsGrid
        filtered={filtered}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
      {showModal && (
        <StudyMaterialsModal
          form={form}
          formError={formError}
          onFormChange={setForm}
          onFileSelect={handleFileSelect}
          onClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default StudyMaterials;
