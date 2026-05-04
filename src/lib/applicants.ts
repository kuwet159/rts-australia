// lib/applicants.ts
import { supabase } from "@/lib/supabase";

export interface ApplicationSummary {
  id: string;
  full_name: string;
  visa_type: string;
}

export async function getAllApplicants(): Promise<ApplicationSummary[]> {
  const { data, error } = await supabase
    .from("applications")
    .select("id, full_name, visa_type")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data;
}

export async function getApplicantById(
  id: string,
): Promise<ApplicationSummary | null> {
  const { data, error } = await supabase
    .from("applications")
    .select("id, full_name, visa_type")
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return data;
}
