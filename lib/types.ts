export type GalleryItemData = {
  id: string;
  media_url: string;
  media_type: "image" | "video";
  title?: string | null;
  comment?: string | null;
  file_path?: string | null;
  created_at?: string | null;
};

export type LeadStatus = "new" | "processing" | "done" | "cancel";

export type Lead = {
  id: string;
  name: string;
  phone: string;
  message?: string | null;
  status?: LeadStatus | null;
  created_at: string;
};
