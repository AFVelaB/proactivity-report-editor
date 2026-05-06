export const saveReport = (report: { id: any; }) => {
  localStorage.setItem(`report-${report.id}`, JSON.stringify(report));
};

export const loadReport = (id: any) => {
  const data = localStorage.getItem(`report-${id}`);
  return data ? JSON.parse(data) : null;
};

export const listReports = () => {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith('report-'))
    .map((key) => JSON.parse(localStorage.getItem(key)!));
};