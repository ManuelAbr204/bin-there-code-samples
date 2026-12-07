import type { Generated } from 'kysely';

export interface Database {
  users: UsersTable;
  pickup_events: PickupEventsTable;
  waste_reports: WasteReportsTable;
  comments: CommentsTable;
  event_participants: EventParticipantsTable;
  event_interests: EventInterestsTable;
  participant_tools: ParticipantToolsTable;
  tools: ToolsTable;
}

export interface UsersTable {
  id: Generated<number>;
  email: string;
  password_hash: string;
  role: string;
  first_name: string;
  last_name: string;
  status: string;
}

export interface PickupEventsTable {
  id: Generated<number>; 
  organizer_id: number; 
  title: string;
  description: string | null; 
  start_time: Date;
  max_capacity: number;
  created_at: Generated<Date>;
  coordinates: any; 
}

export interface WasteReportsTable {
  id: Generated<number>;
  reporter_id: number;
  category_id: number;
  description: string | null; 
  created_at: Generated<Date>;
  coordinates: any; 
  image_url: string | null; 
  status: string; 
}

export interface CommentsTable {
  id: Generated<number>;
  event_id: number;
  user_id: number;
  content: string;
  created_at: Generated<Date>;
}

export interface EventParticipantsTable {
  user_id: number;
  event_id: number;
  joined_at: Generated<Date>;
}

export interface EventInterestsTable {
  user_id: number;
  event_id: number;
}

export interface ParticipantToolsTable {
  user_id: number;
  event_id: number;
  tool_id: number;
}

export interface ToolsTable {
  id: Generated<number>;
  name: string;
}