import "./sendcase.css";
import { useRef, useState } from "react";
import uploadFile from "../utils/uploadtos3";

export default function SendCase() {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false); // ✅ New state

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const fd = new FormData(formRef.current);
      const doctorName = fd.get("doctorName");
      const practice = fd.get("practice");
      const contactEmail = fd.get("contactEmail");
      const patientId = fd.get("patientId");
      const notes = fd.get("notes");
      const files = fd.getAll("files");

      // Upload each file to S3
      const uploadKeys = [];
      for (const f of files) {
        if (f && f.size > 0) {
          const key = await uploadFile(f, {
            doctorName,
            practice,
            contactEmail,
            patientId,
            notes,
          });
          uploadKeys.push(key);
        }
      }

      // Send metadata only to your backend (use VITE_API)
      const res = await fetch(`${import.meta.env.VITE_API}/cases`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorName,
          practice,
          contactEmail,
          patientId,
          notes,
          fileKeys: uploadKeys,
        }),
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Case metadata submission failed: ${res.status} ${txt}`);
      }

      // ✅ Instead of alert, show confirmation message
      setSubmitted(true);
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      alert(err.message || "Submission failed ❌");
    } finally {
      setSending(false);
    }
  };

  // ✅ Confirmation screen after successful submit
  if (submitted) {
    return (
      <div className="send-case confirmation">
        <section className="send-hero-2">
          <div className="send-hero-content">
            <h1>✅ Thank You for Sending Your Case!</h1>
            <p>
              We’ve received your submission and will contact you as soon as we
              review your case.
            </p>
            <button
              className="submit-button"
              onClick={() => setSubmitted(false)} // Optional: let them send another case
            >
              Send Another Case
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Default form UI
  return (
    <div className="send-case">
      <section className="send-hero">
        <div className="send-hero-content">
          <h1>Send a Case</h1>
          <p>Submit your dental case securely to Quality Hands Dental Lab.</p>
        </div>
      </section>

      <section className="form-section">
        <div className="form-container">
          <h2>Case Submission</h2>
          <form ref={formRef} onSubmit={onSubmit}>
            <label>Doctor's Name</label>
            <input name="doctorName" required />

            <label>Practice Name</label>
            <input name="practice" required />

            <label>Contact Email</label>
            <input type="email" name="contactEmail" required />

            <label>Patient ID</label>
            <input
              name="patientId"
              placeholder="Internal ID only (no full name)"
              required
            />

            <label>Upload Case Files</label>
            <input
              type="file"
              name="files"
              multiple
              accept="image/png,application/pdf"
            />

            <label>Additional Notes</label>
            <textarea name="notes" />

            <button className="submit-button" disabled={sending}>
              {sending ? "Uploading…" : "Submit Case"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
