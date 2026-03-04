export const RB_PROOF_STORAGE_KEY = "rbProofArtifacts_v1" as const;

export interface RbProofArtifacts {
  lovableUrl: string;
  githubUrl: string;
  deployUrl: string;
}

export const emptyArtifacts: RbProofArtifacts = {
  lovableUrl: "",
  githubUrl: "",
  deployUrl: "",
};

export function loadArtifacts(): RbProofArtifacts {
  try {
    const raw = localStorage.getItem(RB_PROOF_STORAGE_KEY);
    if (!raw) return emptyArtifacts;
    const parsed = JSON.parse(raw) as Partial<RbProofArtifacts>;
    return {
      lovableUrl: typeof parsed.lovableUrl === "string" ? parsed.lovableUrl : "",
      githubUrl: typeof parsed.githubUrl === "string" ? parsed.githubUrl : "",
      deployUrl: typeof parsed.deployUrl === "string" ? parsed.deployUrl : "",
    };
  } catch {
    return emptyArtifacts;
  }
}

export function saveArtifacts(artifacts: RbProofArtifacts) {
  localStorage.setItem(RB_PROOF_STORAGE_KEY, JSON.stringify(artifacts));
}

function isValidUrl(input: string): boolean {
  if (!input.trim()) return false;
  try {
    const url = new URL(input);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function areAllLinksPresentAndValid(artifacts: RbProofArtifacts): boolean {
  return (
    isValidUrl(artifacts.lovableUrl) &&
    isValidUrl(artifacts.githubUrl) &&
    isValidUrl(artifacts.deployUrl)
  );
}
