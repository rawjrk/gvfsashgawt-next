export const fetchBlob = async (
  url: string,
  init?: RequestInit,
): Promise<Blob> => {
  const response = await fetch(url, init);
  return response.blob();
};
