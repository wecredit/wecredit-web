export interface UseDirectLenderCampaignRedirectParams {
  lenderName: string;
  isLoading: boolean;
  error: unknown;
  canonicalLenderName: string | null;
  mobile: string | null;
  isAuthenticated: boolean;
  userPhone?: string;
}

export interface UseDirectLenderCampaignRedirectReturn {
  isDirectLenderRedirect: boolean;
  directRedirectError: string | null;
}