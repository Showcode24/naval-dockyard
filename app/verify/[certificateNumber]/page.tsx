"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../firebaseClient";

type CertificateDetails = {
vesselName: string;
imoNumber: string;
issueDate: string;
};

export default function CertificateVerification() {
const params = useParams();
const certificateNumber = String(params.certificateNumber ?? "");

const [status, setStatus] = useState("loading");
const [details, setDetails] = useState<CertificateDetails | null>(null);

useEffect(() => {
let active = true;

async function verify() {
setStatus("loading");
setDetails(null);

try {
const reference = doc(db, "certificates", certificateNumber);
const result = await getDoc(reference);

if (!active) return;

if (!result.exists()) {
setStatus("not-found");
return;
}

const data = result.data();

if (data.status !== "issued") {
setStatus("not-issued");
return;
}

setDetails({
vesselName: String(data.vesselName ?? "Not recorded"),
imoNumber: String(data.imoNumber ?? "Not recorded"),
issueDate: String(data.issueDate ?? "Not recorded"),
});

setStatus("verified");
} catch {
if (active) setStatus("error");
}
}

if (certificateNumber) {
verify();
} else {
setStatus("not-found");
}

return () => {
active = false;
};
}, [certificateNumber]);

return (
<main
style={{
maxWidth: 650,
margin: "80px auto",
padding: 30,
textAlign: "center",
fontFamily: "Arial, sans-serif",
}}
>
<h1>Naval Dockyard Limited</h1>
<h2>Certificate Verification</h2>

<p>Certificate Number: {certificateNumber}</p>

{status === "loading" && <p>Checking certificate...</p>}

{status === "verified" && details && (
<section>
<h3>Certificate Verified</h3>
<p><strong>Vessel Name:</strong> {details.vesselName}</p>
<p><strong>IMO Number:</strong> {details.imoNumber}</p>
<p><strong>Date of Issue:</strong> {details.issueDate}</p>
<p><strong>Status:</strong> Issued</p>
</section>
)}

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

