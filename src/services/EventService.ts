import { Kysely, sql } from 'kysely';
import type { Database } from '../../db/schema'; 

export interface CreateEventDTO {
  organizer_id: number;
  title: string;
  description: string | null;
  start_time: Date;
  max_capacity: number;
  lat: number;
  lng: number;
}

export class EventService {
  private db: Kysely<Database>;

  constructor(db: Kysely<Database>) {
    this.db = db; 
  }

  public async createEvent(data: CreateEventDTO) {
    const newEvent = await this.db
      .insertInto('pickup_events')
      .values({
        organizer_id: data.organizer_id,
        title: data.title,
        description: data.description,
        start_time: data.start_time,
        max_capacity: data.max_capacity,
        coordinates: sql`ST_SetSRID(ST_MakePoint(${data.lng}, ${data.lat}), 4326)`
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return newEvent;
  }

  public async getEventById(id: number) {
    const event = await this.db
      .selectFrom('pickup_events')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();

    return event;
  }

  public async getAllEvents() {
    const events = await this.db
      .selectFrom('pickup_events')
      .selectAll()
      .execute();

    return events;
  }
}