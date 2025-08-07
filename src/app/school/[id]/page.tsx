"use client";

// Force dynamic rendering to prevent build errors
export const dynamic = 'force-dynamic';

import { Suspense } from "react";
import { useParams } from "next/navigation";
import ClientSchoolLearnerView from "./ClientSchoolLearnerView";

export default function SchoolPage() {
    const params = useParams();
    const id = params?.id as string;

    return <ClientSchoolLearnerView slug={id} />;
} 