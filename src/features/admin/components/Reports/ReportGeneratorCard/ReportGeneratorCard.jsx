import React, { useState } from 'react';
import { FileText, Download, Loader2 } from 'lucide-react';
import styles from './ReportGeneratorCard.module.css';

export const ReportGeneratorCard = ({ category, onGenerate }) => {
  const [selectedType, setSelectedType] = useState(category.options[0]);
  const [format, setFormat] = useState('PDF');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateClick = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onGenerate({
        reportName: `${category.title} - ${selectedType}`,
        category: category.title,
        format
      });
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <FileText size={20} className={styles.icon} />
        <div>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label>Select Report Type</label>
        <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
          {category.options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className={styles.cardFooter}>
        <div className={styles.formatSelector}>
          <label>
            <input
              type="radio"
              name={`format-${category.id}`}
              value="PDF"
              checked={format === 'PDF'}
              onChange={() => setFormat('PDF')}
            />
            PDF
          </label>
          <label>
            <input
              type="radio"
              name={`format-${category.id}`}
              value="CSV"
              checked={format === 'CSV'}
              onChange={() => setFormat('CSV')}
            />
            CSV / Excel
          </label>
        </div>

        <button
          className={styles.generateBtn}
          onClick={handleGenerateClick}
          disabled={isGenerating}
        >
          {isGenerating ? <Loader2 size={14} className={styles.spin} /> : <Download size={14} />}
          {isGenerating ? 'Exporting...' : 'Export Report'}
        </button>
      </div>
    </div>
  );
};