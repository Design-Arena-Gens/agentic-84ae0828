"use client";

import { useState } from "react";
import AudioRecorder from "@components/AudioRecorder";
import { addTask } from "@lib/db";

export default function TaskForm({ onSaved }: { onSaved: () => void }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title && !content && !audioBlob) return;
    setSaving(true);
    try {
      await addTask({ title, content, audioBlob: audioBlob || undefined });
      setTitle("");
      setContent("");
      setAudioBlob(null);
      onSaved();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="form-row">
        <label>????????</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="????????? ???" />
      </div>
      <div className="form-row">
        <label>????????</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="????????/??????"></textarea>
      </div>
      <div className="form-row">
        <label>?????? ????</label>
        <AudioRecorder onRecorded={setAudioBlob} />
        {audioBlob && (
          <div className="audio-preview">
            <audio controls src={URL.createObjectURL(audioBlob)} />
            <button type="button" className="btn" onClick={() => setAudioBlob(null)}>???????? ????</button>
          </div>
        )}
      </div>
      <div className="form-actions">
        <button className="btn primary" type="submit" disabled={saving}>{saving ? "???????..." : "?????"}</button>
      </div>
    </form>
  );
}
