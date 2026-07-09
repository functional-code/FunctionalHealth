import React, { useCallback, useState } from 'react';
import { UploadCloud, X, Camera } from 'lucide-react';

export default function ImageUploader({ imageFile, onImageSelect, onRemove }) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Generate preview URL when imageFile changes
  React.useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      } else {
        alert("Please upload an image file.");
      }
    }
  }, [onImageSelect]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onImageSelect(e.target.files[0]);
    }
  };

  if (previewUrl) {
    return (
      <div className="bg-white rounded-3xl p-4 shadow-soft border border-gray-100 h-full flex flex-col">
        <div className="relative w-full h-full min-h-[300px] rounded-2xl overflow-hidden border-2 border-gray-100 flex items-center justify-center bg-gray-50">
          <img src={previewUrl} alt="Preview" className="max-w-full max-h-[500px] object-contain" />
          <button 
            className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 backdrop-blur-sm p-2 rounded-full shadow-md transition hover:text-red-500" 
            onClick={onRemove}
            title="Remove image"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100 h-full">
      <label 
        className={`w-full h-full min-h-[300px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragging 
            ? 'border-brand-primary bg-brand-primary/5 scale-[0.99]' 
            : 'border-gray-200 hover:border-brand-primary/50 hover:bg-gray-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="w-20 h-20 bg-brand-surface rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100 text-brand-primary">
          <UploadCloud size={32} strokeWidth={1.5} />
        </div>
        <span className="text-xl font-bold text-gray-800 mb-2">Drag & drop your image here</span>
        <span className="text-gray-500">or click to browse from your device</span>
        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}
