"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { User } from "@/lib/types";
export default function OrganizerSettings() {
  const [user, setUser] = useState<User | null>(null); const [error, setError] = useState("");
  useEffect(() => { api<User>("me").then(setUser).catch((reason) => setError(reason.message)); }, []);
  return <><div className="page-head"><div><p className="eyebrow">ORGANIZER ACCOUNT</p><h1>Profile & verification</h1><p>Your account and listing review status.</p></div></div>{error ? <div className="alert">{error}</div> : null}<section className="panel"><div className="panel-head"><div><h2>{user?.display_name || "Organizer"}</h2><p>{user?.email}</p></div><span className={`status status-${user?.organizer_verified ? "published" : "pending_review"}`}>{user?.organizer_verified ? "verified" : "not verified"}</span></div><p className="muted">Organizer identity verification will be handled through the review workflow. Unverified accounts may submit committee drafts; listings remain unavailable to customers until approved.</p></section><section className="panel"><div className="panel-head"><div><h2>Workspace capabilities</h2><p>Current phase 5 organizer tools</p></div></div><p className="muted">Create and submit committee listings; view requests on published committees; accept or decline pending membership requests. Collection and payout controls will be added with approved payment workflows.</p></section></>;
}
