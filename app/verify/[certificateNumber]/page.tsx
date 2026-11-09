"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebaseClient";

export default function CertificateVerification() {
const params = useParams();
const certificateNumber = String(params.certificateNumber ?? "");

const [status, setStatus] = useState("loading");

useEffect(() => {
async function verify() {
try {
const reference = doc(db, "certificates", certificateNumber);
const result = await getDoc(reference);

if (!result.exists()) {
setStatus("not-found");
} else if (result.data().status === "issued") {
setStatus("verified");
} else {
setStatus("not-issued");
}
} catch {
setStatus("error");
}
}

if (certificateNumber) verify();
}, [certificateNumber]);

return (
<main style={{
maxWidth: 650,
margin: "80px auto",
padding: 30,
textAlign: "center",
fontFamily: "Arial, sans-serif"
}}>
<h1>Naval Dockyard Limited</h1>
<h2>Certificate Verification</h2>

<p>Certificate Number: {certificateNumber}</p>

{status === "loading" && <p>Checking certificate...</p>}
{status === "verified" && <h3>Certificate Verified</h3>}
{status === "not-issued" && (
<h3>This certificate has not been issued.</h3>
)}
{status === "not-found" && (
<h3>Certificate record not found.</h3>
)}
{status === "error" && (
<h3>Verification temporarily unavailable.</h3>
)}
</main>
);
}
