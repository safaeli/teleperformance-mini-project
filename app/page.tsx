"use client";
import { useState } from "react";

export default function ReceiptApp() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    merchant: "",
    date: "",
    total: "",
    currency: "",
  });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
        const response = await fetch("/api/extract", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: reader.result }),
        });

        const data = await response.json();

        if (data.error) {
          alert("AI could not read the receipt. Try a clearer photo.");
        } else {
          setFormData({
            merchant: data.merchant || "",
            date: data.date || "",
            total: data.total || "",
            currency: data.currency || "",
          });
        }
      } catch (err) {
        console.error(err);
        alert("Server error. Check your API key and connection.");
      } finally {
        setLoading(false);
      }
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <header className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Receipt-to-Form</h1>
          <p className="text-slate-500 text-sm">Upload a receipt to auto-fill the form</p>
        </header>

        <div className="mb-8">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <p className="mb-2 text-sm text-blue-600 font-semibold">
                {loading ? "AI is thinking..." : "Click to upload receipt"}
              </p>
              <p className="text-xs text-blue-400">PNG, JPG or JPEG</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleUpload} disabled={loading} />
          </label>
        </div>

        <form className="space-y-4">
          {Object.entries(formData).map(([key, value]) => (
            <div key={key}>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                {key}
              </label>
              <input
                type="text"
                value={value}
                onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-slate-800 transition"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() => alert("Form Data Saved!")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-4 shadow-lg transition"
          >
            Submit Entry
          </button>
        </form>
      </div>
    </div>
  );
}