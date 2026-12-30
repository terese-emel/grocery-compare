"use client";

import { useState } from "react";

export default function ImageUpload({ initialName = "" }) {
  const [fileName, setFileName] = useState(initialName);

  function handleChange(event) {
    const file = event.target.files?.[0];
    setFileName(file ? file.name : initialName);
  }

  return (
    <div>
      <label className="mb-2 block font-medium text-gray-800">
        Product image
      </label>

      <div className="flex overflow-hidden rounded-lg border border-gray-300">
        <input
          type="text"
          value={fileName}
          placeholder="Choose an image"
          readOnly
          className="min-w-0 flex-1 px-3 py-2 outline-none"
        />

        <label
          htmlFor="image"
          className="cursor-pointer bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
        >
          Upload
        </label>

        <input
          id="image"
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
