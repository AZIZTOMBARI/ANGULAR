export interface Conference {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  place: string;
  maxParticipants: number;
  nbParticipants: number;
}
