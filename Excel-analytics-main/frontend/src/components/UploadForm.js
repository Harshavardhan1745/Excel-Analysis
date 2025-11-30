import React, { useState } from 'react';
import API from '../api/api';

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    if (!file) return alert("Please choose a file");

    const fd = new FormData();
    fd.append('file', file);

    try {
      const res = await API.post('/upload', fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      // res.data.data contains Excel JSON
      onUploaded(res.data.data);

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <input type="file" accept=".xls,.xlsx" onChange={(e) => setFile(e.target.files[0])} />
      <button>Upload</button>
    </form>
  );
}
