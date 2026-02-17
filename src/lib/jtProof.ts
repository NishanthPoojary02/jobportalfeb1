export const JT_PROOF_STORAGE_KEY = "jtProofArtifacts_v1" as const;

export interface JtProofArtifacts {
  lovableUrl: string;
  githubUrl: string;
  deployUrl: string;
}

export const emptyArtifacts: JtProofArtifacts = {
  lovableUrl: "",
  githubUrl: "",
  deployUrl: "",
};

export function loadArtifacts(): JtProofArtifacts {
  try {
    const raw = localStorage.getItem(JT_PROOF_STORAGE_KEY);
    if (!raw) return emptyArtifacts;
    const parsed = JSON.parse(raw) as Partial<JtProofArtifacts>;
    return {
      lovableUrl: typeof parsed.lovableUrl === "string" ? parsed.lovableUrl : "",
      githubUrl: typeof parsed.githubUrl === "string" ? parsed.githubUrl : "",
      deployUrl: typeof parsed.deployUrl === "string" ? parsed.deployUrl : "",
    };
  } catch {
    return emptyArtifacts;
  }
}

export function saveArtifacts(artifacts: JtProofArtifacts) {
  localStorage.setItem(JT_PROOF_STORAGE_KEY, JSON.stringify(artifacts));
}

export function isValidUrl(input: string): boolean {
  if (!input.trim()) return false;
  try {
    const url = new URL(input);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function areAllLinksPresentAndValid(artifacts: JtProofArtifacts): boolean {
  return (
    isValidUrl(artifacts.lovableUrl) &&
    isValidUrl(artifacts.githubUrl) &&
    isValidUrl(artifacts.deployUrl)
  );
}

