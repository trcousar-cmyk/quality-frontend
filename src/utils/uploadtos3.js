// frontend/src/utils/uploadtos3.js
export default async function uploadFile(file, formValues) {
	// 1) Ask backend for a presigned URL
	const presignRes = await fetch(
		`${import.meta.env.VITE_API}/presign?filename=${encodeURIComponent(
			file.name
		)}&mime=${encodeURIComponent(file.type)}`
	);

	if (!presignRes.ok) {
		const txt = await presignRes.text();
		throw new Error(`Failed to get presigned URL: ${presignRes.status} ${txt}`);
	}

	const { url, key } = await presignRes.json();

	// 2) Upload file directly to S3 (use the URL from the step above)
	const putRes = await fetch(url, {
		method: "PUT",
		headers: {
			"Content-Type": file.type,
			"x-amz-server-side-encryption": "AES256",
		},
		body: file,
	});
	if (!putRes.ok) {
		const txt = await putRes.text();
		console.error("S3 upload failed:", putRes.status, putRes.statusText, txt);
		throw new Error(`File upload failed: ${putRes.status}`);
	}

	// 3) Return the S3 key so the caller can include it in metadata
	return key;
}
