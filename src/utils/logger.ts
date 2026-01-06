// Light logging system with timestamps; write only
 
export const logEvent = (msg: string, data?: any) => {
  console.log(
    `EVENT — ${msg} — ${new Date().toISOString()}`,
    data ?? ""
  );
};

export const logBreadcrumb = (msg: string, data?: any) => {
  console.log(
    `BREADCRUMB — ${msg} — ${new Date().toISOString()}`,
    data ?? ""
  );
};

export const logError = (msg: string, error?: any) => {
  console.log(
    `ERROR — ${msg} — ${new Date().toISOString()}`,
    error ?? ""
  );
};
