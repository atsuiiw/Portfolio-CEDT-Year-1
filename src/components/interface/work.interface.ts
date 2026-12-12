export interface WorkRecord {
  title: string;
  role: string;
  note: string | null;
  duration: {
    start: string;
    end: string;
  };
  image: string | null;
}
